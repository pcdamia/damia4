import { Component, HostListener, effect, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { CONTACT } from '../../../shared/contact.config';
import { GaTrackingService } from '../../../services/ga-tracking.service';
import { quoteMailto, quoteText } from './quote-email';
import { MAX_QTY, QuoteListService } from './quote-list.service';

@Component({
  standalone: true,
  selector: 'app-quote-panel',
  templateUrl: './quote-panel.component.html',
  styleUrls: ['./quote-panel.component.scss'],
})
export class QuotePanelComponent {
  protected readonly quote = inject(QuoteListService);
  private readonly ga = inject(GaTrackingService);
  private readonly document = inject(DOCUMENT);

  protected readonly contact = CONTACT;
  protected readonly maxQty = MAX_QTY;
  protected readonly copyState = signal<'idle' | 'copied' | 'failed'>('idle');

  constructor() {
    effect(() => {
      this.document.body.style.overflow = this.quote.panelOpen() ? 'hidden' : '';
    });
  }

  protected mailto(): string {
    return quoteMailto(this.quote.lines());
  }

  @HostListener('document:keydown.escape')
  protected close(): void {
    this.quote.panelOpen.set(false);
  }

  protected changeQty(partNumber: string, value: string): void {
    this.quote.setQty(partNumber, Number(value));
  }

  protected emailOpened(): void {
    this.ga.trackEvent('generate_lead', 'engagement', 'marketplace_quote_email');
  }

  /** Fallback for webmail users, whose browsers often have no mail app to open. */
  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(quoteText(this.quote.lines()));
      this.copyState.set('copied');
    } catch {
      this.copyState.set('failed');
    }
  }
}
