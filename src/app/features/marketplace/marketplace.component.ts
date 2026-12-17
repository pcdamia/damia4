import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../services/seo.service';
import { CONTACT } from '../../shared/contact.config';
import { CatalogBrowserComponent } from './catalog/catalog-browser.component';
import { QuotePanelComponent } from './catalog/quote-panel.component';
import { AUDIENCE_DATA, SOLUTION_DATA, PROJECTS_DATA } from './marketplace.data';

@Component({
  standalone: true,
  selector: 'app-marketplace',
  imports: [CommonModule, RouterModule, CatalogBrowserComponent, QuotePanelComponent],
  templateUrl: './marketplace.component.html',
  styleUrls: ['./marketplace.component.scss']
})
export class MarketplaceComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    const provider = {
      '@type': 'Organization',
      name: 'Damia Technologies',
      url: CONTACT.url,
      telephone: CONTACT.phoneSchema,
      email: CONTACT.email,
    };
    const items = [
      ...AUDIENCE_DATA.map((m) => ({ name: `${m.name} Packs`, category: 'Audience Packs' })),
      ...SOLUTION_DATA.map((m) => ({ name: `${m.name} Solutions`, category: 'Solution Packs' })),
      ...PROJECTS_DATA.map((p) => ({ name: `${p.name} Project`, category: 'Core Projects' })),
    ];
    this.seo.setStructuredData({
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      name: 'Damia Marketplace',
      url: `${CONTACT.url}/marketplace`,
      provider,
      itemListElement: items.map((it) => ({
        '@type': 'Offer',
        category: it.category,
        availability: 'https://schema.org/InStock',
        itemOffered: { '@type': 'Service', name: it.name, provider },
      })),
    });
  }
}
