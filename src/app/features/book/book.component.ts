import { Component, signal, computed, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { firebaseConfig } from '../../../environments/firebase.config';
import { environment } from '../../../environments/environment';
import { BookingService, type TimeSlot } from './booking.service';
import { GaTrackingService } from '../../services/ga-tracking.service';

declare global {
  interface Window {
    grecaptcha?: {
      ready: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

@Component({
  standalone: true,
  selector: 'app-book',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterModule, MatIconModule, MatSnackBarModule],
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.scss'],
  providers: []
})
export class BookComponent implements OnInit {
  readonly isSubmitting = signal(false);
  readonly submitted = signal(false);
  readonly useSlotFlow = signal(false);
  readonly eventType = signal<'call' | 'meeting'>('call');
  readonly selectedDate = signal<string | null>(null);
  readonly slots = signal<TimeSlot[]>([]);
  readonly loadingSlots = signal(false);
  readonly configured = signal<boolean | null>(null);
  readonly slotsError = signal<string | null>(null);
  readonly selectedSlot = signal<TimeSlot | null>(null);
  readonly step = signal<'choose' | 'slots' | 'form' | 'confirm'>('choose');
  readonly bookingResult = signal<{ bookingId: string; googleEventId: string } | null>(null);

  readonly recaptchaSiteKey = signal((environment as { recaptcha?: { siteKey?: string } }).recaptcha?.siteKey ?? '');
  readonly form: ReturnType<FormBuilder['group']>;
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);
  private readonly booking = inject(BookingService);
  private readonly ga = inject(GaTrackingService);
  private readonly platformId = inject(PLATFORM_ID);
  private recaptchaLoadPromise: Promise<void> | null = null;

  readonly next14Days = computed(() => {
    const days: string[] = [];
    const d = new Date();
    for (let i = 0; i < 14; i++) {
      const x = new Date(d);
      x.setDate(d.getDate() + i);
      days.push(x.toISOString().slice(0, 10));
    }
    return days;
  });

  readonly userTz = computed(() => {
    if (isPlatformBrowser(this.platformId)) {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/New_York';
    }
    return 'America/New_York';
  });

  /** Format YYYY-MM-DD for display (e.g. "Mon 3/2") */
  formatDay(day: string): string {
    const d = new Date(day + 'T12:00:00Z');
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'numeric', day: 'numeric' });
  }

  constructor() {
    this.form = this.fb.group({
      organizationType: ['', Validators.required],
      locations: ['', Validators.required],
      primaryIssue: ['', Validators.required],
      timeline: ['', Validators.required],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      message: [''],
      company: [''],
      industry: [''],
      acknowledgePolicy: [false, Validators.requiredTrue]
    });
  }

  ngOnInit(): void {
    // reCAPTCHA v3 script is loaded lazily on submit.
  }

  private async loadRecaptcha(siteKey: string): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.recaptchaLoadPromise) {
      return this.recaptchaLoadPromise;
    }
    this.recaptchaLoadPromise = new Promise<void>((resolve, reject) => {
      if (typeof window === 'undefined') {
        resolve();
        return;
      }
      if (window.grecaptcha) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load reCAPTCHA'));
      document.head.appendChild(script);
    });
    return this.recaptchaLoadPromise;
  }

  private async executeRecaptcha(action: string): Promise<string | null> {
    if (!isPlatformBrowser(this.platformId)) return null;
    const siteKey = this.recaptchaSiteKey();
    if (!siteKey) {
      return null;
    }
    try {
      await this.loadRecaptcha(siteKey);
      // Wait briefly for grecaptcha to be fully ready (handles first-load race conditions).
      let attempts = 0;
      while (
        (!window.grecaptcha || !window.grecaptcha.execute || !window.grecaptcha.ready) &&
        attempts < 5
      ) {
        await new Promise((resolve) => setTimeout(resolve, 200));
        attempts++;
      }
      if (!window.grecaptcha || !window.grecaptcha.execute || !window.grecaptcha.ready) {
        this.snackBar.open('Security verification is unavailable. Please try again.', 'Close', {
          duration: 3000,
        });
        return null;
      }
      return await new Promise<string>((resolve, reject) => {
        window.grecaptcha!.ready(() => {
          window.grecaptcha!
            .execute(siteKey, { action })
            .then((token) => resolve(token))
            .catch((err) => reject(err));
        });
      });
    } catch {
      this.snackBar.open('Security verification failed to load. Please refresh and try again.', 'Close', {
        duration: 4000,
      });
      return null;
    }
  }

  selectType(type: 'call' | 'meeting'): void {
    this.eventType.set(type);
  }

  selectDate(date: string): void {
    this.selectedDate.set(date);
    this.fetchSlots();
  }

  fetchSlots(): void {
    const date = this.selectedDate();
    if (!date) return;
    this.loadingSlots.set(true);
    this.configured.set(null);
    this.slotsError.set(null);
    this.booking
      .getAvailability({
        type: this.eventType(),
        from: date,
        to: date,
        tz: this.userTz()
      })
      .then((res) => {
        this.configured.set(res.configured);
        this.slots.set(res.slots);
        this.slotsError.set(res.error ?? null);
        this.step.set('slots');
      })
      .catch((err) => {
        this.configured.set(false);
        this.slots.set([]);
        this.slotsError.set(err?.message ?? 'Failed to load times');
        this.step.set('slots');
      })
      .finally(() => this.loadingSlots.set(false));
  }

  selectSlot(slot: TimeSlot): void {
    this.selectedSlot.set(slot);
    this.step.set('form');
    this.useSlotFlow.set(true);
  }

  backToChoose(): void {
    this.step.set('choose');
    this.selectedDate.set(null);
    this.selectedSlot.set(null);
    this.slots.set([]);
    this.configured.set(null);
    this.slotsError.set(null);
  }

  backToSlots(): void {
    this.step.set('slots');
    this.selectedSlot.set(null);
  }

  async submitSlotBooking(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    const slot = this.selectedSlot();
    const name = this.form.get('name')?.value?.trim();
    const email = this.form.get('email')?.value?.trim();
    if (!slot || !name || !email) {
      this.form.get('name')?.markAsTouched();
      this.form.get('email')?.markAsTouched();
      this.snackBar.open('Please enter your name and email.', 'Close', { duration: 3000 });
      return;
    }
    if (!this.form.get('acknowledgePolicy')?.value) {
      this.form.get('acknowledgePolicy')?.markAsTouched();
      this.snackBar.open('Please acknowledge the Refund & Return Policy to continue.', 'Close', { duration: 3000 });
      return;
    }
    this.isSubmitting.set(true);
    let recaptchaToken: string | undefined;
    try {
      if (this.recaptchaSiteKey()) {
        const token = await this.executeRecaptcha('book_slot');
        if (!token) {
          this.isSubmitting.set(false);
          return;
        }
        recaptchaToken = token;
      }
      const result = await this.booking.bookSlot({
        type: this.eventType(),
        startUtc: slot.startUtc,
        name,
        email,
        phone: this.form.get('phone')?.value?.trim() || undefined,
        reason: this.form.get('message')?.value?.trim() || undefined,
        company: this.form.get('company')?.value?.trim() || undefined,
        industry: this.form.get('industry')?.value?.trim() || undefined,
        recaptchaToken,
      });
      this.ga.trackEvent('generate_lead', 'engagement', 'book_slot');
      this.bookingResult.set({ bookingId: result.bookingId, googleEventId: result.googleEventId });
      this.submitted.set(true);
      this.step.set('confirm');
    } catch (err: unknown) {
      const msg = err && typeof (err as { message?: string }).message === 'string' ? (err as { message: string }).message : 'Booking failed. Please try again or use the form below.';
      this.snackBar.open(msg, 'Close', { duration: 5000 });
    } finally {
      this.isSubmitting.set(false);
    }
  }

  async submit(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.useSlotFlow() && this.selectedSlot()) {
      await this.submitSlotBooking();
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.isSubmitting.set(true);
    try {
      const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
      const firestore = getFirestore(app);
      await addDoc(collection(firestore, 'book_requests'), {
        ...this.form.value,
        submittedAt: new Date(),
        status: 'new'
      });
      this.ga.trackEvent('generate_lead', 'engagement', 'book_request');
      this.submitted.set(true);
      this.form.reset();
    } catch (err) {
      console.error(err);
      this.snackBar.open('Something went wrong. Please try again or call us.', 'Close', { duration: 5000 });
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
