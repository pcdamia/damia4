import { Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { CONTACT } from '../../../shared/contact.config';
import { ProductArtComponent } from './product-art.component';
import { CatalogProduct, CatalogSection, CatalogService, matchesQuery } from './catalog.service';
import { QuoteListService } from './quote-list.service';

const PAGE_SIZE = 24;

@Component({
  standalone: true,
  selector: 'app-catalog-browser',
  imports: [ProductArtComponent],
  templateUrl: './catalog-browser.component.html',
  styleUrls: ['./catalog-browser.component.scss'],
})
export class CatalogBrowserComponent {
  private readonly catalog = inject(CatalogService);
  protected readonly quote = inject(QuoteListService);
  protected readonly contact = CONTACT;

  protected readonly sections = computed(() => this.catalog.index()?.sections ?? []);
  protected readonly failed = this.catalog.failed;
  protected readonly activeId = signal('');
  protected readonly searchAll = signal(false);
  protected readonly query = signal('');
  protected readonly loading = signal(true);
  protected readonly visibleCount = signal(PAGE_SIZE);
  private readonly products = signal<CatalogProduct[]>([]);

  protected artFor(p: CatalogProduct): string {
    return p.sectionId ?? this.activeId();
  }

  protected readonly active = computed(() => this.sections().find((s) => s.id === this.activeId()));
  protected readonly matches = computed(() => this.products().filter((p) => matchesQuery(p, this.query())));
  protected readonly shown = computed(() => this.matches().slice(0, this.visibleCount()));

  constructor() {
    afterNextRender(() => void this.start());
  }

  protected setQuery(value: string): void {
    this.query.set(value);
    this.visibleCount.set(PAGE_SIZE);
  }

  protected showMore(): void {
    this.visibleCount.update((n) => n + PAGE_SIZE);
  }

  protected async choose(section: CatalogSection): Promise<void> {
    this.activeId.set(section.id);
    this.searchAll.set(false);
    this.query.set('');
    await this.show(() => this.catalog.loadSection(section), section.id);
  }

  protected async toggleSearchAll(): Promise<void> {
    const all = !this.searchAll();
    this.searchAll.set(all);
    const section = this.active();
    if (all) await this.show(() => this.catalog.loadAll(), '');
    else if (section) await this.show(() => this.catalog.loadSection(section), section.id);
  }

  private async start(): Promise<void> {
    await this.catalog.loadIndex();
    const first = this.sections()[0];
    if (first) await this.choose(first);
    else this.loading.set(false);
  }

  /** Ignores a response that arrives after the visitor has already switched sections. */
  private async show(load: () => Promise<CatalogProduct[]>, forId: string): Promise<void> {
    this.loading.set(true);
    this.visibleCount.set(PAGE_SIZE);
    try {
      const list = await load();
      if (forId === this.activeId() || (!forId && this.searchAll())) this.products.set(list);
    } catch {
      this.catalog.failed.set(true);
    } finally {
      this.loading.set(false);
    }
  }
}
