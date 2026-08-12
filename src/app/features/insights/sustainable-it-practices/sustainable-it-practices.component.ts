import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-sustainable-it-practices',
  templateUrl: './sustainable-it-practices.component.html',
  styleUrls: ['./sustainable-it-practices.component.scss']
})
export class SustainableItPracticesComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Sustainable IT Practices | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Implement sustainable IT practices for your organization.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'sustainable it practices, implementation, organization' },
      { property: 'og:title', content: 'Sustainable IT Practices | Damia Technologies' },
      { property: 'og:description', content: 'Implement sustainable IT practices for your organization.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/sustainable-it-practices.png' }
    ]);
  }
}
