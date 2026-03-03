import { Injectable } from '@angular/core';
import { firebaseConfig } from '../../../environments/firebase.config';

export interface TimeSlot {
  startUtc: string;
  endUtc: string;
  startLocal: string;
  endLocal: string;
}

export interface AvailabilityParams {
  type: 'call' | 'meeting';
  from: string; // YYYY-MM-DD
  to?: string;
  tz?: string;
}

export interface AvailabilityResult {
  slots: TimeSlot[];
  configured: boolean;
  error?: string;
}

export interface BookParams {
  type: 'call' | 'meeting';
  startUtc: string;
  name: string;
  email: string;
  phone?: string;
  reason?: string;
  company?: string;
  industry?: string;
  /** reCAPTCHA v2 response token; required when server has RECAPTCHA_SECRET set */
  recaptchaToken?: string;
}

export interface BookResult {
  bookingId: string;
  googleEventId: string;
  status: string;
}

const FUNCTIONS_REGION = 'us-central1';

function functionsBaseUrl(): string {
  return `https://${FUNCTIONS_REGION}-${firebaseConfig.projectId}.cloudfunctions.net`;
}

@Injectable({ providedIn: 'root' })
export class BookingService {
  async getAvailability(params: AvailabilityParams): Promise<AvailabilityResult> {
    const q = new URLSearchParams({
      type: params.type,
      from: params.from,
      ...(params.to != null && { to: params.to }),
      ...(params.tz != null && { tz: params.tz }),
    });
    const url = `${functionsBaseUrl()}/getAvailability?${q.toString()}`;
    const res = await fetch(url, { method: 'GET' });
    const data = (await res.json()) as AvailabilityResult & { error?: string | { message?: string; status?: string } };
    if (!res.ok) {
      const err = data?.error;
      const msg =
        typeof err === 'string' ? err : (err && typeof err === 'object' && 'message' in err ? (err as { message?: string }).message : undefined) ?? `Request failed: ${res.status}`;
      throw new Error(msg);
    }
    return data as AvailabilityResult;
  }

  async bookSlot(params: BookParams): Promise<BookResult> {
    const url = `${functionsBaseUrl()}/bookSlot`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: params.type,
        startUtc: params.startUtc,
        name: params.name,
        email: params.email,
        phone: params.phone,
        reason: params.reason,
        company: params.company,
        industry: params.industry,
        recaptchaToken: params.recaptchaToken,
      }),
    });
    const data = (await res.json()) as BookResult & { error?: string | { message?: string; status?: string } };
    if (!res.ok) {
      const err = data?.error;
      const msg =
        typeof err === 'string' ? err : (err as { message?: string })?.message ?? `Request failed: ${res.status}`;
      throw new Error(msg);
    }
    return data as BookResult;
  }
}
