import { QuoteLine } from './quote-list.service';
import { quoteMailto, quoteText } from './quote-email';

const line = (partNumber: string, qty = 1, title = `Switch ${partNumber}`): QuoteLine => ({ partNumber, title, manufacturer: 'Acme', qty });

describe('quote email', () => {
  it('addresses the team and counts units in the subject', () => {
    const url = new URL(quoteMailto([line('A1', 2), line('B2', 3)]));
    expect(url.protocol).toBe('mailto:');
    expect(url.pathname).toBe('contact@damiatech.com');
    expect(url.searchParams.get('subject')).toBe('Quote request: 5 items');
  });

  it('uses the singular for one item', () => {
    expect(new URL(quoteMailto([line('A1')])).searchParams.get('subject')).toBe('Quote request: 1 item');
  });

  it('lists quantity, part number, title and manufacturer for each line', () => {
    expect(quoteText([line('A1', 4, '24 port PoE switch')])).toContain('4 x A1 - 24 port PoE switch (Acme)');
  });

  it('keeps awkward characters intact through the link', () => {
    const body = new URL(quoteMailto([line('A&B=1', 1, 'Router "Pro" & more #1')])).searchParams.get('body') ?? '';
    expect(body).toContain('A&B=1 - Router "Pro" & more #1');
  });

  it('stays short enough for common mail apps even with a full list', () => {
    const full = Array.from({ length: 25 }, (_, i) => line(`PART-NUMBER-${i}`, 12, 'A very long product title that will be clipped to a sensible length for email'));
    expect(quoteMailto(full).length).toBeLessThan(4500);
  });
});
