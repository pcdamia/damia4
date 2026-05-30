/**
 * Single source of truth for Damia contact details.
 * Use these constants everywhere instead of hardcoding phone/email,
 * and keep JSON-LD / structured data in sync with `phoneSchema`.
 */
export const CONTACT = {
  /** Human-readable, for display in UI */
  phoneDisplay: '(929) 224-4099',
  /** E.164, for tel: links */
  phoneE164: '+19292244099',
  /** Spaced form used in schema.org structured data */
  phoneSchema: '+1 929 224 4099',
  email: 'contact@damiatech.com',
  locality: 'Brooklyn',
  region: 'NY',
  country: 'US',
  url: 'https://damiatech.com',
} as const;
