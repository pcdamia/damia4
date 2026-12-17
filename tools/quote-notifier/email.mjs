const RECEIPT_COOLDOWN_MS = 24 * 60 * 60 * 1000;

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function itemRows(items) {
  return items
    .map((i) => {
      const detail = `${escapeHtml(i.manufacturer)} · ${escapeHtml(i.partNumber)}`;
      return `<tr><td>${escapeHtml(i.qty)}×</td><td>${escapeHtml(i.title)}<br><small>${detail}</small></td></tr>`;
    })
    .join('');
}

const unescapeHtml = (text) =>
  text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

/** Plain-text twin of the HTML body: tags removed first, then entities decoded, so typed "<b>" stays as typed. */
const toText = (html) =>
  unescapeHtml(html.replace(/<br\s*\/?>/g, '\n').replace(/<\/(p|tr)>/g, '\n').replace(/<[^>]*>/g, ''))
    .split('\n').map((line) => line.trim()).filter(Boolean).join('\n');

/** Everything the requester typed is escaped: it is untrusted and ends up in HTML email. */
export function buildQuoteEmails(quote, quoteId, adminEmail) {
  const items = Array.isArray(quote.items) ? quote.items : [];
  const units = items.reduce((sum, i) => sum + (Number(i.qty) || 0), 0);
  const table = `<table cellpadding="6" style="border-collapse:collapse">${itemRows(items)}</table>`;

  const adminHtml = `
    <p><strong>New marketplace quote request</strong> (${items.length} lines, ${units} units)</p>
    <p><strong>${escapeHtml(quote.name)}</strong>${quote.title ? `, ${escapeHtml(quote.title)}` : ''}<br>
    ${escapeHtml(quote.organisation)}<br>
    ${escapeHtml(quote.email)}${quote.phone ? ` · ${escapeHtml(quote.phone)}` : ''}</p>
    ${quote.notes ? `<p><strong>Notes:</strong><br>${escapeHtml(quote.notes).replace(/\n/g, '<br>')}</p>` : ''}
    ${table}
    <p><small>Quote ID: ${escapeHtml(quoteId)}</small></p>`;

  const receiptHtml = `
    <p>Hi ${escapeHtml(quote.name)},</p>
    <p>We received your quote request and will send itemized pricing within 72 hours.</p>
    ${table}
    <p>Questions in the meantime? Reply to this email or call (929) 224-4099.</p>
    <p>— Damia Technologies</p>`;

  return {
    admin: { to: adminEmail, subject: `Quote request: ${quote.organisation} (${units} units)`, html: adminHtml, text: toText(adminHtml) },
    receipt: { to: quote.email, subject: 'We received your quote request', html: receiptHtml, text: toText(receiptHtml) },
  };
}

/**
 * A visitor chooses the receipt address, so a stranger could point it at someone else's inbox.
 * One receipt per address per day keeps that from becoming a spam relay.
 */
export function canSendReceipt(email, earlierQuotes, now = Date.now()) {
  const address = String(email).trim().toLowerCase();
  return !earlierQuotes.some((q) => {
    const sent = q.receiptSentAt?.toMillis?.() ?? 0;
    return String(q.email).trim().toLowerCase() === address && now - sent < RECEIPT_COOLDOWN_MS;
  });
}
