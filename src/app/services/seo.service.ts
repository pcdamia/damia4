import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { filter, map, mergeMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly doc = inject(DOCUMENT);
  private readonly jsonLdId = 'page-jsonld';

  private readonly defaultTitle = 'Damia Technologies | Managed IT & Procurement for NYC';
  private readonly defaultDescription = 'Managed IT and infrastructure for small businesses and schools in NYC. Senior-level support, E-Rate expertise, and discounted hardware sourcing.';

  constructor() {}

  /**
   * Initializes the automatic SEO updates based on route data.
   * Looks for 'title' and 'description' properties in route data.
   */
  initRouteListeners(): void {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => this.activatedRoute),
      map(route => {
        while (route.firstChild) route = route.firstChild;
        return route;
      }),
      filter(route => route.outlet === 'primary'),
      mergeMap(route => route.data)
    ).subscribe(data => {
      const title = data['title'] ? `${data['title']} | Damia Tech` : this.defaultTitle;
      const description = data['description'] || this.defaultDescription;
      
      this.clearStructuredData();
      this.updateMetadata(title, description);
    });
  }

  /** Inject (or replace) a per-page JSON-LD structured-data block in <head>. */
  setStructuredData(data: unknown): void {
    this.clearStructuredData();
    const script = this.doc.createElement('script');
    script.type = 'application/ld+json';
    script.id = this.jsonLdId;
    script.textContent = JSON.stringify(data);
    this.doc.head.appendChild(script);
  }

  /** Remove the per-page JSON-LD block (called on each navigation). */
  clearStructuredData(): void {
    this.doc.getElementById(this.jsonLdId)?.remove();
  }

  /**
   * Manually update metadata. Useful for dynamic pages like individual Insights.
   */
  updateMetadata(title: string, description: string): void {
    this.titleService.setTitle(title);
    this.metaService.updateTag({ name: 'description', content: description });
    
    // Open Graph / Social Media tags
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({ name: 'twitter:description', content: description });
  }
}
