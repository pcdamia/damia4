import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-it-documentation',
  templateUrl: './it-documentation.component.html',
  styleUrls: ['./it-documentation.component.scss']
})
export class ItDocumentationComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('IT Documentation | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Maintain clear and organized IT documentation with our tools.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'it documentation, organization, clarity' },
      { property: 'og:title', content: 'IT Documentation | Damia Technologies' },
      { property: 'og:description', content: 'Maintain clear and organized IT documentation with our tools.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/it-documentation.png' }
    ]);
  }
}
