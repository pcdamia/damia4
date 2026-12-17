#!/usr/bin/env node
/**
 * Sends the emails for new marketplace quotes. Run it every few minutes (cron or an n8n
 * "Execute Command" node). It only makes outbound calls: Firestore and SMTP.
 *
 *   node notify.mjs            process quotes with status "new"
 *   node notify.mjs --sample   print the emails for a made-up quote; needs no credentials
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildQuoteEmails, canSendReceipt } from './email.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const BATCH = 25;

function loadEnv() {
  try {
    for (const line of readFileSync(join(here, '.env'), 'utf8').split('\n')) {
      const match = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
      if (match && !(match[1] in process.env)) process.env[match[1]] = match[2];
    }
  } catch {
    // No .env file: rely on the real environment.
  }
}

function required(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}. Copy .env.example to .env and fill it in.`);
  return value;
}

function printSample() {
  const { admin, receipt } = buildQuoteEmails(
    { name: 'Alex <b>Rivera</b>', organisation: 'PS 123', email: 'alex@example.org', phone: '718-555-0100', notes: 'FY2027, 3 sites',
      items: [{ partNumber: 'C1200-16P-2G', title: '1200 16 port GE PoE 2x1G', manufacturer: 'Cisco Systems', qty: 4 }] },
    'sample-id',
    process.env.QUOTE_ADMIN_EMAIL ?? 'contact@damiatech.com',
  );
  for (const mail of [admin, receipt]) console.log(`--- to ${mail.to}\nSubject: ${mail.subject}\n${mail.text.trim()}\n`);
}

async function run() {
  const { initializeApp, applicationDefault } = await import('firebase-admin/app');
  const { getFirestore, FieldValue } = await import('firebase-admin/firestore');
  const nodemailer = (await import('nodemailer')).default;

  initializeApp({ credential: applicationDefault(), projectId: required('FIREBASE_PROJECT_ID') });
  const db = getFirestore();
  const adminEmail = required('QUOTE_ADMIN_EMAIL');
  const smtpUser = required('SMTP_USER');
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com', port: 465, secure: true,
    auth: { user: smtpUser, pass: required('SMTP_PASS') },
  });
  const from = `Damia Technologies <${smtpUser}>`;

  const pending = await db.collection('marketplace_quotes').where('status', '==', 'new').limit(BATCH).get();
  console.log(`${pending.size} new quote(s)`);

  for (const doc of pending.docs) {
    const quote = doc.data();
    const { admin, receipt } = buildQuoteEmails(quote, doc.id, adminEmail);
    try {
      if (!quote.adminNotifiedAt) {
        await transport.sendMail({ from, ...admin });
        await doc.ref.update({ adminNotifiedAt: FieldValue.serverTimestamp() });
      }
      const earlier = (await db.collection('marketplace_quotes').where('email', '==', quote.email).get()).docs
        .filter((d) => d.id !== doc.id).map((d) => d.data());
      const update = { status: 'notified' };
      if (canSendReceipt(quote.email, earlier)) {
        await transport.sendMail({ from, ...receipt });
        update.receiptSentAt = FieldValue.serverTimestamp();
      }
      await doc.ref.update(update);
      console.log(`notified ${doc.id}`);
    } catch (error) {
      console.error(`failed ${doc.id}: ${error.message}; it stays "new" and is retried next run`);
      process.exitCode = 1;
    }
  }
}

loadEnv();
if (process.argv.includes('--sample')) printSample();
else await run();
