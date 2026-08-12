import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-it-vendor-management',
  templateUrl: './it-vendor-management.component.html',
  styleUrls: ['./it-vendor-management.component.scss']
})
export class ItVendorManagementComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('IT Vendor Management | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Build strong partnerships with our IT vendor management solutions.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'it vendor management, partnerships, solutions' },
      { property: 'og:title', content: 'IT Vendor Management | Damia Technologies' },
      { property: 'og:description', content: 'Build strong partnerships with our IT vendor management solutions.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/it-vendor-management.png' }
    ]);
  }
}
