import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface CatalogSection {
  id: string;
  label: string;
  /** Equipment in this section normally falls under E-Rate Category 2. A hint, not a guarantee. */
  eRateCat2: boolean;
  count: number;
  pages: number;
}

export interface CatalogProduct {
  partNumber: string;
  title: string;
  manufacturer: string;
  /** Set only on results from an all-equipment search. */
  section?: string;
  sectionId?: string;
}

interface CatalogIndex {
  generatedAt: string;
  total: number;
  sections: CatalogSection[];
}

const BASE = '/data/catalog';

/** Reads the static catalog written by `npm run catalog`. Nothing here talks to a server or database. */
@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly sectionCache = new Map<string, Promise<CatalogProduct[]>>();

  readonly index = signal<CatalogIndex | null>(null);
  readonly failed = signal(false);

  async loadIndex(): Promise<void> {
    if (!this.browser || this.index()) return;
    try {
      this.index.set(await this.getJson<CatalogIndex>(`${BASE}/index.json`));
    } catch {
      this.failed.set(true);
    }
  }

  loadSection(section: CatalogSection): Promise<CatalogProduct[]> {
    let pending = this.sectionCache.get(section.id);
    if (!pending) {
      pending = this.fetchSection(section);
      this.sectionCache.set(section.id, pending);
      pending.catch(() => this.sectionCache.delete(section.id));
    }
    return pending;
  }

  async loadAll(): Promise<CatalogProduct[]> {
    const sections = this.index()?.sections ?? [];
    const lists = await Promise.all(
      sections.map(async (s) => (await this.loadSection(s)).map((p) => ({ ...p, section: s.label, sectionId: s.id }))),
    );
    return lists.flat();
  }

  private async fetchSection(section: CatalogSection): Promise<CatalogProduct[]> {
    const pages = Array.from({ length: section.pages }, (_, i) =>
      this.getJson<CatalogProduct[]>(`${BASE}/${section.id}-${i + 1}.json`),
    );
    return (await Promise.all(pages)).flat();
  }

  private async getJson<T>(url: string): Promise<T> {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url}: ${response.status}`);
    return response.json() as Promise<T>;
  }
}

/** Every word typed must appear somewhere in the title, part number or manufacturer. */
export function matchesQuery(product: CatalogProduct, query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const haystack = `${product.title} ${product.partNumber} ${product.manufacturer}`.toLowerCase();
  return words.every((word) => haystack.includes(word));
}
