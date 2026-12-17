/* eslint-disable require-jsdoc, valid-jsdoc, max-len, @typescript-eslint/no-non-null-assertion, quotes */
import {onDocumentCreated} from "firebase-functions/v2/firestore";
import {onRequest} from "firebase-functions/v2/https";
import * as logger from "firebase-functions/logger";
import cors from "cors";
import {initializeApp} from "firebase-admin/app";
import {getFirestore} from "firebase-admin/firestore";
import * as nodemailer from "nodemailer";
import {queryFreeBusy, createCalendarEvent, isConfigured} from "./calendarClient.js";
import {generateSlots, type EventType} from "./slots.js";
import {buildQuoteEmails, escapeHtml, type QuoteRequest} from "./quoteEmail.js";

// Initialize Firebase Admin
initializeApp();
const db = getFirestore();

// Email configuration for Gmail
const emailConfig = {
  service: "gmail",
  auth: {
    user: "no-reply@damiatech.com",
    pass: process.env.EMAIL_PASSWORD, // Set this in Firebase Functions config
  },
};

// Create email transporter
const transporter = nodemailer.createTransport(emailConfig);

// Cloud Function that triggers when a new document is added to mail collection
export const sendEmail = onDocumentCreated(
  "mail/{documentId}",
  async (event) => {
    try {
      const emailData = event.data?.data();
      const documentId = event.params.documentId;

      if (!emailData) {
        logger.error("No email data found");
        return;
      }

      logger.info(`Processing email document: ${documentId}`);

      // Send email
      const emailOptions = {
        from: "no-reply@damiatech.com",
        to: emailData.to,
        subject: emailData.message.subject,
        html: emailData.message.html,
        text: emailData.message.text,
      };

      await transporter.sendMail(emailOptions);

      // Update the document with delivery status
      const {getFirestore} = await import("firebase-admin/firestore");
      const db = getFirestore();
      await db.collection("mail").doc(documentId).update({
        delivery: {
          state: "SUCCESS",
          startTime: new Date().toISOString(),
          endTime: new Date().toISOString(),
          attempts: 1,
          error: null,
        },
      });

      logger.info(`Email sent successfully for document: ${documentId}`);
    } catch (error) {
      logger.error("Error sending email:", error);

      // Update the document with error status
      const {getFirestore} = await import("firebase-admin/firestore");
      const db = getFirestore();
      await db.collection("mail").doc(event.params.documentId).update({
        delivery: {
          state: "ERROR",
          startTime: new Date().toISOString(),
          endTime: new Date().toISOString(),
          attempts: 1,
          error: error instanceof Error ? error.message : String(error),
        },
      });

      throw error;
    }
  }
);

// ----- Booking: availability + book (Google Calendar + slot lock) -----

const SLOT_LOCKS = "slotLocks";
const BOOKINGS = "bookings";
const HOLD_EXPIRY_MIN = 15;
const RATE_LIMITS = "bookingRateLimits";
const EMAIL_RATE_LIMIT_PER_DAY = 3;
const IP_RATE_LIMIT_PER_DAY = 20;

const BOOKING_ADMIN_EMAIL = process.env.BOOKING_ADMIN_EMAIL || "booking@damiatech.com";

const CORS_ORIGINS = [
  "http://localhost:4200",
  "http://localhost:8080",
  "https://damia-ca7bc.web.app",
  "https://damia-ca7bc.firebaseapp.com",
  "https://damiatech.com",
];

const corsMiddleware = cors({
  origin: CORS_ORIGINS,
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
});

function slotLockDocId(calendarId: string, type: string, startUtc: string): string {
  const safe = startUtc.replace(/[:.]/g, "-");
  return `${calendarId}_${type}_${safe}`;
}

/** Fetch slotLocks that are held or confirmed in the given date range; return as busy blocks for slot generation. */
async function getFirestoreBusyBlocks(eventType: EventType, fromDate: string, toDate: string): Promise<Array<{start: Date; end: Date}>> {
  const fromTime = `${fromDate}T00:00:00.000Z`;
  const toTime = `${toDate}T23:59:59.999Z`;
  const snap = await db.collection(SLOT_LOCKS)
    .where("type", "==", eventType)
    .where("startUtc", ">=", fromTime)
    .where("startUtc", "<=", toTime)
    .get();
  const blocks: Array<{start: Date; end: Date}> = [];
  for (const doc of snap.docs) {
    const data = doc.data();
    if (data?.status !== "held" && data?.status !== "confirmed") continue;
    const startUtc = data.startUtc as string | undefined;
    const endUtc = data.endUtc as string | undefined;
    if (startUtc && endUtc) {
      blocks.push({start: new Date(startUtc), end: new Date(endUtc)});
    }
  }
  return blocks;
}

/** Extract Calendar API error message from GaxiosError / API response for user-facing message. */
function getCalendarApiErrorMessage(err: unknown): string | null {
  if (!err || typeof err !== "object") return null;
  const o = err as { response?: { data?: { error?: { message?: string; errors?: Array<{ message?: string }> } } }; message?: string };
  const msg = o.response?.data?.error?.message ?? o.response?.data?.error?.errors?.[0]?.message ?? o.message;
  return typeof msg === "string" && msg.length > 0 ? msg : null;
}

/** Read POST body: use rawBody to avoid framework 400 on parse; fallback to req.body. */
function getPostBody(req: {body?: unknown; rawBody?: Buffer}): Record<string, unknown> {
  if (req.rawBody && req.rawBody.length > 0) {
    try {
      return JSON.parse(req.rawBody.toString("utf8")) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  if (req.body && typeof req.body === "object" && !Array.isArray(req.body)) {
    return req.body as Record<string, unknown>;
  }
  return {};
}

/** Increment and check simple per-day rate limits for booking attempts. Returns true if allowed. */
async function checkRateLimit(kind: "ip" | "email", key: string, limitPerDay: number): Promise<boolean> {
  const normalizedKey = key || "unknown";
  const day = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const docId = `${kind}:${normalizedKey}:${day}`;
  try {
    const allowed = await db.runTransaction(async (tx) => {
      const ref = db.collection(RATE_LIMITS).doc(docId);
      const snap = await tx.get(ref);
      const current = (snap.exists && typeof snap.data()?.count === "number") ? Number(snap.data()!.count) : 0;
      if (current >= limitPerDay) {
        return false;
      }
      tx.set(ref, {
        kind,
        key: normalizedKey,
        day,
        count: current + 1,
        updatedAt: new Date().toISOString(),
      }, {merge: true});
      return true;
    });
    return allowed;
  } catch (err) {
    logger.error("rateLimit: transaction failed", {kind, key: normalizedKey, err: err instanceof Error ? err.message : String(err)});
    // On failure, fail open to avoid blocking legitimate bookings due to transient Firestore issues.
    return true;
  }
}

/** Verify reCAPTCHA v2 token with Google. Returns true iff verification passed. */
async function verifyRecaptcha(token: string, secret: string): Promise<boolean> {
  const url = "https://www.google.com/recaptcha/api/siteverify";
  const body = new URLSearchParams({secret, response: token});
  const res = await fetch(url, {
    method: "POST",
    headers: {"Content-Type": "application/x-www-form-urlencoded"},
    body: body.toString(),
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

/** Availability: POST JSON body { type, from, to?, tz? } → { slots, configured, error? } */
export const getAvailability = onRequest(
  {
    region: "us-central1",
    serviceAccount: "booking-sa@damia-ca7bc.iam.gserviceaccount.com",
  },
  (req, res) => {
    corsMiddleware(req, res, async () => {
      if (req.method === "OPTIONS") {
        res.status(204).send("");
        return;
      }
      if (req.method !== "POST" && req.method !== "GET") {
        res.status(405).json({slots: [], configured: false, error: "Method not allowed"});
        return;
      }
      const data = req.method === "POST" ? getPostBody(req) : (req.query as Record<string, string>);
      const {type, from: fromDate, to: toDate, tz} = (data ?? {}) as Record<string, string>;
      const eventType = type === "meeting" ? "meeting" : "call";
      const from = typeof fromDate === "string" ? fromDate : new Date().toISOString().slice(0, 10);
      const to = typeof toDate === "string" ? toDate : from;
      const timezoneDisplay = typeof tz === "string" ? tz : "America/New_York";

      if (!isConfigured()) {
        const hasId = !!process.env.CALENDAR_ID;
        const hasEmail = !!process.env.CALENDAR_IMPERSONATE_EMAIL;
        const reason = !hasId && !hasEmail ? "CALENDAR_ID and CALENDAR_IMPERSONATE_EMAIL not set" : !hasId ? "CALENDAR_ID not set" : "CALENDAR_IMPERSONATE_EMAIL not set";
        logger.warn("getAvailability: not configured", {reason});
        res.status(200).json({slots: [], configured: false, error: reason});
        return;
      }

      try {
        const timeMin = new Date(from + "T00:00:00Z");
        const timeMax = new Date(to + "T23:59:59Z");
        const [{busy: calendarBusy}, firestoreBusy] = await Promise.all([
          queryFreeBusy(timeMin, timeMax),
          getFirestoreBusyBlocks(eventType, from, to),
        ]);
        const busyBlocks = [
          ...calendarBusy.map((b) => ({start: b.start, end: b.end})),
          ...firestoreBusy,
        ];
        const slots = generateSlots({
          type: eventType,
          fromDate: from,
          toDate: to,
          busy: busyBlocks,
          timezoneDisplay,
        });
        res.status(200).json({slots, configured: true});
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : String(err);
        logger.error("getAvailability: calendar error", {errMsg});
        res.status(200).json({slots: [], configured: false, error: errMsg});
      }
    });
  }
);

/** Book slot: POST JSON body { type, startUtc, name, email, phone?, reason? } → { bookingId, googleEventId, status } */
export const bookSlot = onRequest(
  {
    region: "us-central1",
    serviceAccount: "booking-sa@damia-ca7bc.iam.gserviceaccount.com",
  },
  (req, res) => {
    corsMiddleware(req, res, async () => {
      try {
        if (req.method === "OPTIONS") {
          res.status(204).send("");
          return;
        }
        if (req.method !== "POST") {
          res.status(405).json({error: "Method not allowed"});
          return;
        }
        const data = getPostBody(req);
        const {type, startUtc, name, email, phone, reason, company, industry, recaptchaToken} = data as {
          type?: unknown;
          startUtc?: unknown;
          name?: unknown;
          email?: unknown;
          phone?: unknown;
          reason?: unknown;
          company?: unknown;
          industry?: unknown;
          recaptchaToken?: unknown;
        };

        const recaptchaSecret = process.env.RECAPTCHA_SECRET;
        if (recaptchaSecret) {
          const token = typeof recaptchaToken === "string" && recaptchaToken.trim().length > 0 ? recaptchaToken.trim() : null;
          if (!token) {
            res.status(400).json({error: "Security verification required. Please complete the captcha and try again."});
            return;
          }
          const verified = await verifyRecaptcha(token, recaptchaSecret);
          if (!verified) {
            logger.warn("bookSlot: reCAPTCHA verification failed");
            res.status(403).json({error: "Security verification failed. Please try again."});
            return;
          }
        }

        // --- Simple rate limiting (per IP and per email per day) ---
        const ipHeader = (req.headers["x-forwarded-for"] || req.headers["X-Forwarded-For"]) as string | undefined;
        const ip = (ipHeader?.split(",")[0].trim() || (req.ip as string | undefined) || "unknown").toLowerCase();
        const emailKey = typeof email === "string" ? (email as string).trim().toLowerCase() : "";

        const [ipAllowed, emailAllowed] = await Promise.all([
          checkRateLimit("ip", ip, IP_RATE_LIMIT_PER_DAY),
          emailKey ? checkRateLimit("email", emailKey, EMAIL_RATE_LIMIT_PER_DAY) : Promise.resolve(true),
        ]);
        if (!ipAllowed || !emailAllowed) {
          logger.warn("bookSlot: rate limit exceeded", {ip, email: emailKey, ipAllowed, emailAllowed});
          res.status(429).json({error: "Too many booking attempts. Please try again later or contact us directly."});
          return;
        }

        const eventType: EventType = type === "meeting" ? "meeting" : "call";

        if (!name || typeof name !== "string" || name.trim().length === 0) {
          res.status(400).json({error: "Name is required"});
          return;
        }
        if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          res.status(400).json({error: "Valid email is required"});
          return;
        }
        if (!startUtc || typeof startUtc !== "string") {
          res.status(400).json({error: "startUtc is required"});
          return;
        }
        if (!isConfigured()) {
          res.status(503).json({error: "Booking is not configured"});
          return;
        }

        const {getCalendarId} = await import("./calendarClient.js");
        const calendarId = getCalendarId();
        if (!calendarId) {
          res.status(503).json({error: "Calendar not configured"});
          return;
        }
        const start = new Date(startUtc);
        const durationMin = eventType === "call" ? 30 : 60;
        const end = new Date(start.getTime() + durationMin * 60 * 1000);
        const endUtc = end.toISOString();
        const lockId = slotLockDocId(calendarId, eventType, startUtc);

        let bookingId: string;
        try {
          bookingId = await db.runTransaction(async (tx) => {
            const ref = db.collection(SLOT_LOCKS).doc(lockId);
            const snap = await tx.get(ref);
            if (snap.exists) {
              const status = snap.data()?.status;
              if (status === "confirmed" || status === "held") {
                throw new Error("SLOT_TAKEN");
              }
            }
            const bookingRef = db.collection(BOOKINGS).doc();
            const id = bookingRef.id;
            const requestPayload = {
              name: (name as string).trim(),
              email: (email as string).trim(),
              phone: (phone && String(phone).trim()) || null,
              reason: (reason && String(reason).trim()) || null,
              company: (company && String(company).trim()) || null,
              industry: (industry && String(industry).trim()) || null,
            };
            tx.set(ref, {
              startUtc,
              endUtc,
              type: eventType,
              status: "held",
              holdExpiresAt: new Date(Date.now() + HOLD_EXPIRY_MIN * 60 * 1000).toISOString(),
              createdAt: new Date().toISOString(),
              request: requestPayload,
            });
            tx.set(bookingRef, {
              startUtc,
              endUtc,
              type: eventType,
              status: "pending",
              slotLockId: lockId,
              request: requestPayload,
              createdAt: new Date().toISOString(),
            });
            return id;
          });
        } catch (e) {
          if (e instanceof Error && e.message === "SLOT_TAKEN") {
            res.status(409).json({error: "This slot was just taken. Please choose another."});
            return;
          }
          logger.error("bookSlot: transaction failed", {err: e instanceof Error ? e.message : String(e)});
          res.status(500).json({error: "Booking could not be reserved. Please try again or contact us."});
          return;
        }

        try {
          const summary = eventType === "call" ? "20-Min Operational Clarity Call" : "Operational Review Meeting";
          const description = [
            `Booked via damiatech.com`,
            `Name: ${(name as string).trim()}`,
            `Email: ${(email as string).trim()}`,
            phone && String(phone).trim() ? `Phone: ${String(phone).trim()}` : "",
            company && String(company).trim() ? `Company: ${String(company).trim()}` : "",
            industry && String(industry).trim() ? `Industry: ${String(industry).trim()}` : "",
            reason && String(reason).trim() ? `Reason: ${String(reason).trim()}` : "",
          ].filter(Boolean).join("\n");
          const googleEventId = await createCalendarEvent({
            startUtc,
            endUtc,
            summary,
            description,
            attendeeEmail: (email as string).trim(),
            privateExtended: {bookingId},
          });
          await db.collection(SLOT_LOCKS).doc(lockId).update({
            status: "confirmed",
            googleEventId,
            updatedAt: new Date().toISOString(),
          });
          await db.collection(BOOKINGS).doc(bookingId).update({
            status: "confirmed",
            googleEventId,
            updatedAt: new Date().toISOString(),
          });

          const mailRef = db.collection("mail").doc();
          const startLocal = new Date(startUtc).toLocaleString("en-US", {
            dateStyle: "full",
            timeStyle: "short",
            timeZone: "America/New_York",
          });
          const html = `
        <p>Your appointment is confirmed.</p>
        <p><strong>${summary}</strong></p>
        <p><strong>When:</strong> ${startLocal} (Eastern)</p>
        <p>You should receive a calendar invite to this email. If you need to reschedule, reply to this email or contact us.</p>
        <p>— Damia Technologies</p>
      `;
          await mailRef.set({
            to: (email as string).trim(),
            message: {
              subject: `Confirmed: ${summary}`,
              html,
              text: html.replace(/<[^>]*>/g, ""),
            },
          });

          if (BOOKING_ADMIN_EMAIL) {
            const adminMailRef = db.collection("mail").doc();
            const adminHtml = `
        <p>New booking received.</p>
        <p><strong>${summary}</strong></p>
        <p><strong>When:</strong> ${startLocal} (Eastern)</p>
        <p><strong>Name:</strong> ${escapeHtml((name as string).trim())}</p>
        <p><strong>Email:</strong> ${escapeHtml((email as string).trim())}</p>
        ${phone && String(phone).trim() ? `<p><strong>Phone:</strong> ${escapeHtml(String(phone).trim())}</p>` : ""}
        ${company && String(company).trim() ? `<p><strong>Company:</strong> ${escapeHtml(String(company).trim())}</p>` : ""}
        ${industry && String(industry).trim() ? `<p><strong>Industry:</strong> ${escapeHtml(String(industry).trim())}</p>` : ""}
        ${reason && String(reason).trim() ? `<p><strong>Reason:</strong> ${escapeHtml(String(reason).trim())}</p>` : ""}
        <p><strong>Booking ID:</strong> ${bookingId}</p>
      `;
            await adminMailRef.set({
              to: BOOKING_ADMIN_EMAIL,
              message: {
                subject: `New booking: ${summary} – ${startLocal}`,
                html: adminHtml,
                text: adminHtml.replace(/<[^>]*>/g, ""),
              },
            });
          }

          res.status(200).json({bookingId, googleEventId, status: "confirmed"});
        } catch (err) {
          const errMsg = err instanceof Error ? err.message : String(err);
          const apiMessage = getCalendarApiErrorMessage(err);
          logger.error("bookSlot: calendar create failed", {errMsg, calendarId, apiMessage});
          try {
            await db.collection(SLOT_LOCKS).doc(lockId).update({
              status: "failed",
              error: errMsg,
              updatedAt: new Date().toISOString(),
            });
            await db.collection(BOOKINGS).doc(bookingId).update({
              status: "failed",
              error: errMsg,
              updatedAt: new Date().toISOString(),
            });
          } catch (updateErr) {
            logger.warn("bookSlot: failed to mark slot/booking as failed", {err: updateErr});
          }
          const userMessage = apiMessage || "Could not create the calendar event. Please try another slot or contact us.";
          res.status(500).json({error: userMessage});
        }
      } catch (topErr) {
        const msg = topErr instanceof Error ? topErr.message : String(topErr);
        logger.error("bookSlot: unhandled error", {err: msg});
        if (!res.headersSent) {
          res.status(500).json({error: "Something went wrong. Please try again or contact us."});
        }
      }
    });
  }
);

// ----- Marketplace quotes: email the team and the requester -----

const QUOTE_ADMIN_EMAIL = process.env.QUOTE_ADMIN_EMAIL || "contact@damiatech.com";

// Cloud Function that triggers when a visitor submits a quote request from the marketplace
export const notifyMarketplaceQuote = onDocumentCreated(
  "marketplace_quotes/{quoteId}",
  async (event) => {
    const quote = event.data?.data() as QuoteRequest | undefined;
    if (!quote) {
      logger.error("notifyMarketplaceQuote: no data", {quoteId: event.params.quoteId});
      return;
    }
    for (const mail of buildQuoteEmails(quote, event.params.quoteId, QUOTE_ADMIN_EMAIL)) {
      await db.collection("mail").add({
        to: mail.to,
        message: {subject: mail.subject, html: mail.html, text: mail.html.replace(/<[^>]*>/g, "")},
      });
    }
  }
);
