import { Injectable, signal, computed } from '@angular/core';

const STORAGE_KEY = 'damia_cookie_consent';

export type ConsentStatus = 'accepted' | 'declined' | null;

@Injectable({
  providedIn: 'root'
})
export class CookieConsentService {
  private readonly stored = signal<ConsentStatus>(this.readStored());

  /** True if user accepted, false if declined, null if not yet chosen. */
  readonly consentGiven = computed(() => this.stored());

  /** True only when user has explicitly accepted. Use this to gate analytics. */
  readonly hasAnalyticsConsent = computed(() => this.stored() === 'accepted');

  /** True when user has made a choice (accept or decline). Hide banner when true. */
  readonly hasChosen = computed(() => this.stored() !== null);

  private readStored(): ConsentStatus {
    if (typeof localStorage === 'undefined') return null;
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === 'accepted' || v === 'declined') return v;
    return null;
  }

  accept(): void {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    this.stored.set('accepted');
  }

  decline(): void {
    localStorage.setItem(STORAGE_KEY, 'declined');
    this.stored.set('declined');
  }
}
