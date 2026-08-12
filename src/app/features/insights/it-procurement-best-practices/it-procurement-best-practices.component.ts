import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-it-procurement-best-practices',
  templateUrl: './it-procurement-best-practices.component.html',
  styleUrls: ['./it-procurement-best-practices.component.scss']
})
export class ItProcurementBestPracticesComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('IT Procurement Best Practices | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Optimize your IT procurement with our best practices guide.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'it procurement, best practices, optimization' },
      { property: 'og:title', content: 'IT Procurement Best Practices | Damia Technologies' },
      { property: 'og:description', content: 'Optimize your IT procurement with our best practices guide.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/it-procurement-best-practices.png' }
    ]);
  }
}
