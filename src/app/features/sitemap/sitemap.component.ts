import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-sitemap',
  imports: [CommonModule, RouterModule],
  templateUrl: './sitemap.component.html',
  styleUrls: ['./sitemap.component.scss']
})
export class SitemapComponent {
  readonly links: { label: string; path: string }[] = [
    { label: 'Home', path: '/' },
    { label: 'Approach', path: '/approach' },
    { label: 'Capabilities (Services)', path: '/services' },
    { label: 'Industries', path: '/industries' },
    { label: 'Industries — Businesses', path: '/industries/businesses' },
    { label: 'Industries — Schools', path: '/industries/schools' },
    { label: 'E-Rate for Schools & Libraries', path: '/e-rate' },
    { label: 'Managed IT Services', path: '/msp-services' },
    { label: 'IT Infrastructure Services', path: '/infrastructure-services' },
    { label: 'Security Services', path: '/security-services' },
    { label: 'Procurement & Vendor Services', path: '/vendor-services' },
    { label: 'IT Architecture', path: '/it-architecture' },
    { label: 'Marketplace', path: '/marketplace' },
    { label: 'Operational Review', path: '/operational-review' },
    { label: 'Insights', path: '/insights' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
    { label: 'Book a call', path: '/book' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms of Service', path: '/terms' }
  ];
}
