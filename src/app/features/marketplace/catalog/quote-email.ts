import { CONTACT } from '../../../shared/contact.config';
import { QuoteLine } from './quote-list.service';

const MAX_TITLE = 70;

const clip = (text: string): string => (text.length > MAX_TITLE ? `${text.slice(0, MAX_TITLE - 1)}…` : text);

/** One compact line per item, so a full list still fits in a mailto link. */
export function quoteText(lines: QuoteLine[]): string {
  const items = lines.map((line) => `${line.qty} x ${line.partNumber} - ${clip(line.title)} (${line.manufacturer})`);
  return [
    'Hello Damia team,',
    '',
    'Please send itemized pricing for:',
    '',
    ...items,
    '',
    'Name:',
    'School or company:',
    'Phone:',
    'Notes (E-Rate funding year, sites, timeline):',
  ].join('\r\n');
}

export function quoteMailto(lines: QuoteLine[]): string {
  const units = lines.reduce((sum, line) => sum + line.qty, 0);
  const subject = `Quote request: ${units} ${units === 1 ? 'item' : 'items'}`;
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(quoteText(lines))}`;
}
