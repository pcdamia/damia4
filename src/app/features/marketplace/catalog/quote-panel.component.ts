import { Component, HostListener, effect, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CONTACT } from '../../../shared/contact.config';
import { GaTrackingService } from '../../../services/ga-tracking.service';
import { MAX_QTY, QuoteListService } from './quote-list.service';
import { QuoteRequestService } from './quote-request.service';

type Status = 'editing' | 'sending' | 'sent' | 'failed';

@Component({
  standalone: true,
  selector: 'app-quote-panel',
  imports: [ReactiveFormsModule],
  templateUrl: './quote-panel.component.html',
  styleUrls: ['./quote-panel.component.scss'],
})
export class QuotePanelComponent {
  protected readonly quote = inject(QuoteListService);
  private readonly requests = inject(QuoteRequestService);
  private readonly ga = inject(GaTrackingService);
  private readonly document = inject(DOCUMENT);
  private readonly fb = inject(FormBuilder);

  protected readonly contact = CONTACT;
  protected readonly maxQty = MAX_QTY;
  protected readonly status = signal<Status>('editing');

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    organisation: ['', [Validators.required, Validators.maxLength(160)]],
    title: ['', Validators.maxLength(120)],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    phone: ['', Validators.maxLength(40)],
    notes: ['', Validators.maxLength(2000)],
    // Real visitors never see this field; bots tend to fill every input.
    website: [''],
  });

  constructor() {
    effect(() => {
      this.document.body.style.overflow = this.quote.panelOpen() ? 'hidden' : '';
    });
  }

  @HostListener('document:keydown.escape')
  protected close(): void {
    if (!this.quote.panelOpen()) return;
    this.quote.panelOpen.set(false);
    if (this.status() === 'sent') this.status.set('editing');
  }

  protected changeQty(partNumber: string, value: string): void {
    this.quote.setQty(partNumber, Number(value));
  }

  protected async send(): Promise<void> {
    if (this.form.invalid || !this.quote.lines().length) {
      this.form.markAllAsTouched();
      return;
    }
    const { website, ...fields } = this.form.getRawValue();
    this.status.set('sending');
    try {
      if (!website) await this.requests.submit(fields, this.quote.lines());
      this.ga.trackEvent('generate_lead', 'engagement', 'marketplace_quote');
      this.quote.clear();
      this.form.reset();
      this.status.set('sent');
    } catch (error) {
      console.error('Quote request failed:', error);
      this.status.set('failed');
    }
  }
}
