import { Injectable, PLATFORM_ID, afterNextRender, computed, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CatalogProduct } from './catalog.service';

export interface QuoteLine {
  partNumber: string;
  title: string;
  manufacturer: string;
  qty: number;
}

export const MAX_QUOTE_LINES = 50;
export const MAX_QTY = 9999;
const STORAGE_KEY = 'damia.quote';

/** The visitor's in-progress quote. Kept in localStorage so a refresh doesn't lose it. */
@Injectable({ providedIn: 'root' })
export class QuoteListService {
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private restored = false;

  readonly lines = signal<QuoteLine[]>([]);
  readonly panelOpen = signal(false);
  readonly itemCount = computed(() => this.lines().reduce((sum, line) => sum + line.qty, 0));
  readonly full = computed(() => this.lines().length >= MAX_QUOTE_LINES);

  constructor() {
    // Restoring after first render keeps server-rendered and hydrated markup identical.
    afterNextRender(() => this.restore());
    effect(() => {
      const lines = this.lines();
      if (this.browser && this.restored) this.persist(lines);
    });
  }

  has(partNumber: string): boolean {
    return this.lines().some((line) => line.partNumber === partNumber);
  }

  qtyOf(partNumber: string): number {
    return this.lines().find((line) => line.partNumber === partNumber)?.qty ?? 0;
  }

  add(product: CatalogProduct): void {
    if (this.has(product.partNumber)) {
      this.setQty(product.partNumber, this.qtyOf(product.partNumber) + 1);
    } else if (!this.full()) {
      const { partNumber, title, manufacturer } = product;
      this.lines.update((lines) => [...lines, { partNumber, title, manufacturer, qty: 1 }]);
    }
  }

  setQty(partNumber: string, qty: number): void {
    const clamped = Math.min(MAX_QTY, Math.floor(qty));
    if (!(clamped >= 1)) return this.remove(partNumber);
    this.lines.update((lines) => lines.map((line) => (line.partNumber === partNumber ? { ...line, qty: clamped } : line)));
  }

  remove(partNumber: string): void {
    this.lines.update((lines) => lines.filter((line) => line.partNumber !== partNumber));
  }

  clear(): void {
    this.lines.set([]);
  }

  private restore(): void {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      if (Array.isArray(saved)) this.lines.set(saved.filter(isQuoteLine).slice(0, MAX_QUOTE_LINES));
    } catch {
      // Unreadable or blocked storage: start with an empty quote.
    }
    this.restored = true;
  }

  private persist(lines: QuoteLine[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage full or blocked: the quote still works for this visit.
    }
  }
}

function isQuoteLine(value: unknown): value is QuoteLine {
  const line = value as QuoteLine;
  return (
    !!line &&
    typeof line.partNumber === 'string' &&
    typeof line.title === 'string' &&
    typeof line.manufacturer === 'string' &&
    Number.isInteger(line.qty) &&
    line.qty >= 1 &&
    line.qty <= MAX_QTY
  );
}
