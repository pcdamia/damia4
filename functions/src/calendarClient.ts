/* eslint-disable require-jsdoc, valid-jsdoc, camelcase, object-curly-spacing, operator-linebreak */
/* eslint-disable @typescript-eslint/no-non-null-assertion */
/**
 * Google Calendar API: FreeBusy query and Events.insert.
 * Uses Cloud Functions' service account + Domain-Wide Delegation (no JSON key).
 *
 * The function must run as a dedicated service account that:
 * - Has Calendar API DWD granted in Workspace Admin (by client ID)
 * - Impersonates a bookings user via CALENDAR_IMPERSONATE_EMAIL
 */

import {google, calendar_v3} from "googleapis";
import * as logger from "firebase-functions/logger";

let calendar: calendar_v3.Calendar | null = null;

function getCalendarId(): string | null {
  return process.env.CALENDAR_ID ?? null;
}

function getImpersonateEmail(): string | null {
  return process.env.CALENDAR_IMPERSONATE_EMAIL ?? null;
}

function isConfigured(): boolean {
  return !!(getCalendarId() && getImpersonateEmail());
}

/** Build Calendar API client using ADC + subject (DWD). */
async function getCalendarClient(): Promise<calendar_v3.Calendar> {
  if (calendar) return calendar;

  const calendarId = getCalendarId();
  const subject = getImpersonateEmail();
  if (!calendarId || !subject) {
    throw new Error("Calendar not configured: set CALENDAR_ID and CALENDAR_IMPERSONATE_EMAIL");
  }

  const auth = new google.auth.GoogleAuth({
    scopes: ["https://www.googleapis.com/auth/calendar"],
    clientOptions: {
      subject,
    },
  });
  calendar = google.calendar({version: "v3", auth});
  return calendar;
}

export interface FreeBusyResult {
  busy: Array<{ start: Date; end: Date }>;
  calendarId: string;
}

/** Query FreeBusy for the configured calendar over [timeMin, timeMax]. */
export async function queryFreeBusy(timeMin: Date, timeMax: Date): Promise<FreeBusyResult> {
  const calendarId = getCalendarId();
  if (!calendarId) throw new Error("CALENDAR_ID not set");
  const cal = await getCalendarClient();
  const res = await cal.freebusy.query({
    requestBody: {
      timeMin: timeMin.toISOString(),
      timeMax: timeMax.toISOString(),
      items: [{ id: calendarId }],
    },
  });
  const data = res.data;
  const calendars = data.calendars ?? {};
  const calData = calendars[calendarId];
  if (!calData) return { busy: [], calendarId };
  const busy = (calData.busy ?? []).map((b) => ({
    start: new Date(b.start!),
    end: new Date(b.end!),
  }));
  return { busy, calendarId };
}

export interface CreateEventInput {
  startUtc: string; // ISO
  endUtc: string;
  summary: string;
  description?: string;
  attendeeEmail?: string;
  privateExtended?: Record<string, string>;
}

/** Create an event on the configured calendar (timezone America/New_York for start/end). */
export async function createCalendarEvent(input: CreateEventInput): Promise<string> {
  const calendarId = getCalendarId();
  if (!calendarId) throw new Error("CALENDAR_ID not set");
  const cal = await getCalendarClient();
  // Omit attendees unless using DWD with JWT (subject). Otherwise Calendar API returns:
  // "Service accounts cannot invite attendees without Domain-Wide Delegation of Authority."
  const event: calendar_v3.Schema$Event = {
    summary: input.summary,
    description: input.description ?? undefined,
    start: {
      dateTime: input.startUtc,
      timeZone: "UTC",
    },
    end: {
      dateTime: input.endUtc,
      timeZone: "UTC",
    },
    extendedProperties: input.privateExtended
      ? { private: input.privateExtended }
      : undefined,
  };
  const res = await cal.events.insert({
    calendarId,
    requestBody: event,
  });
  const id = res.data.id;
  if (!id) throw new Error("Calendar API did not return event id");
  logger.info("Calendar event created", { eventId: id, calendarId });
  return id;
}

export { isConfigured, getCalendarId };
