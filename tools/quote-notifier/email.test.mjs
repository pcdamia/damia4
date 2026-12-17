import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildQuoteEmails, canSendReceipt, escapeHtml } from './email.mjs';

const quote = {
  name: '<script>alert(1)</script>', organisation: 'Acme "School" & Co', email: 'a@b.co', notes: 'line1\n<img src=x onerror=1>',
  items: [{ partNumber: 'P1', title: '<b>Switch</b>', manufacturer: "O'Reilly", qty: 3 }],
};

test('visitor-typed text is escaped in both emails', () => {
  const { admin, receipt } = buildQuoteEmails(quote, 'Q1', 'ops@example.com');
  for (const mail of [admin, receipt]) assert.ok(!/<script|<img|<b>Switch/.test(mail.html), 'unescaped markup leaked');
});

test('admin email goes to the team and the receipt to the requester', () => {
  const { admin, receipt } = buildQuoteEmails(quote, 'Q1', 'ops@example.com');
  assert.equal(admin.to, 'ops@example.com');
  assert.equal(receipt.to, 'a@b.co');
  assert.match(admin.subject, /3 units/);
});

test('escapeHtml tolerates missing values', () => {
  assert.equal(escapeHtml(null), '');
  assert.equal(escapeHtml(undefined), '');
});

test('only one receipt per address per day, ignoring case', () => {
  const now = Date.UTC(2026, 11, 20, 12);
  const sentAt = (hoursAgo) => ({ toMillis: () => now - hoursAgo * 3600_000 });
  assert.equal(canSendReceipt('A@B.co', [{ email: 'a@b.co', receiptSentAt: sentAt(2) }], now), false);
  assert.equal(canSendReceipt('a@b.co', [{ email: 'a@b.co', receiptSentAt: sentAt(30) }], now), true);
  assert.equal(canSendReceipt('a@b.co', [{ email: 'other@b.co', receiptSentAt: sentAt(1) }], now), true);
  assert.equal(canSendReceipt('a@b.co', [{ email: 'a@b.co' }], now), true);
});

test('the plain-text body shows what the visitor typed, not HTML entities', () => {
  const { admin } = buildQuoteEmails({ ...quote, name: 'Ann <b>Lee</b> & Co' }, 'Q1', 'ops@example.com');
  assert.match(admin.text, /Ann <b>Lee<\/b> & Co/);
  assert.doesNotMatch(admin.text, /&lt;|&amp;/);
});
