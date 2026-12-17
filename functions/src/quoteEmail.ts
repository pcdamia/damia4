/* eslint-disable require-jsdoc, valid-jsdoc */
export interface QuoteItem {
  partNumber: string;
  title: string;
  manufacturer: string;
  qty: number;
}

export interface QuoteRequest {
  name: string;
  organisation: string;
  title?: string;
  email: string;
  phone?: string;
  notes?: string;
  items: QuoteItem[];
}

export interface OutgoingMail {
  to: string;
  subject: string;
  html: string;
}

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function itemRows(items: QuoteItem[]): string {
  return items
    .map((i) => {
      const detail = `${escapeHtml(i.manufacturer)} · ${escapeHtml(i.partNumber)}`;
      return `<tr><td>${escapeHtml(i.qty)}×</td><td>${escapeHtml(i.title)}<br><small>${detail}</small></td></tr>`;
    })
    .join("");
}

/** Everything the requester typed is escaped: it is untrusted and ends up in HTML email. */
export function buildQuoteEmails(quote: QuoteRequest, quoteId: string, adminEmail: string): OutgoingMail[] {
  const totalUnits = quote.items.reduce((sum, i) => sum + i.qty, 0);
  const table = `<table cellpadding="6" style="border-collapse:collapse">${itemRows(quote.items)}</table>`;

  const adminHtml = `
    <p><strong>New marketplace quote request</strong> (${quote.items.length} lines, ${totalUnits} units)</p>
    <p><strong>${escapeHtml(quote.name)}</strong>${quote.title ? `, ${escapeHtml(quote.title)}` : ""}<br>
    ${escapeHtml(quote.organisation)}<br>
    ${escapeHtml(quote.email)}${quote.phone ? ` · ${escapeHtml(quote.phone)}` : ""}</p>
    ${quote.notes ? `<p><strong>Notes:</strong><br>${escapeHtml(quote.notes).replace(/\n/g, "<br>")}</p>` : ""}
    ${table}
    <p><small>Quote ID: ${escapeHtml(quoteId)}</small></p>`;

  const receiptHtml = `
    <p>Hi ${escapeHtml(quote.name)},</p>
    <p>We received your quote request and will send itemized pricing within 72 hours.</p>
    ${table}
    <p>Questions in the meantime? Reply to this email or call (929) 224-4099.</p>
    <p>— Damia Technologies</p>`;

  return [
    {to: adminEmail, subject: `Quote request: ${quote.organisation} (${totalUnits} units)`, html: adminHtml},
    {to: quote.email, subject: "We received your quote request", html: receiptHtml},
  ];
}
