import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-it-compliance-education',
  templateUrl: './it-compliance-education.component.html',
  styleUrls: ['./it-compliance-education.component.scss']
})
export class ItComplianceEducationComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('IT Compliance Education | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Stay compliant with our IT compliance education programs.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'it compliance, education, training' },
      { property: 'og:title', content: 'IT Compliance Education | Damia Technologies' },
      { property: 'og:description', content: 'Stay compliant with our IT compliance education programs.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/it-compliance-education.png' }
    ]);
  }
}
