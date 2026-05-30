import { Injectable, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { CookieConsentService } from './cookie-consent.service';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

@Injectable({
  providedIn: 'root',
})
export class GaTrackingService {
  private initialized = false;
  private platformId = inject(PLATFORM_ID);

  constructor(private readonly consent: CookieConsentService, private readonly router: Router) {
    effect(() => {
      if (isPlatformBrowser(this.platformId) && this.consent.hasAnalyticsConsent()) {
        this.ensureInitialized();
        const url = this.router.url;
        this.trackPageView(url);
      }
    });
  }

  private ensureInitialized(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.initialized) return;
    const measurementId = (environment as { analytics?: { measurementId?: string } }).analytics?.measurementId;
    if (!measurementId) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      function (...args: unknown[]) {
        window.dataLayer!.push(args);
      };

    window.gtag('js', new Date());
    window.gtag('config', measurementId, { send_page_view: false });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);

    this.initialized = true;
  }

  trackPageView(url: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (!this.consent.hasAnalyticsConsent()) return;
    const measurementId = (environment as { analytics?: { measurementId?: string } }).analytics?.measurementId;
    if (!measurementId) return;
    this.ensureInitialized();
    window.gtag?.('event', 'page_view', {
      page_path: url,
    });
  }

  trackEvent(action: string, category: string, label?: string, value?: number): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (!this.consent.hasAnalyticsConsent()) return;
    this.ensureInitialized();
    window.gtag?.('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
}

