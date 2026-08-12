import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-it-audit-checklist',
  templateUrl: './it-audit-checklist.component.html',
  styleUrls: ['./it-audit-checklist.component.scss']
})
export class ItAuditChecklistComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('IT Audit Checklist | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Ensure compliance and security with our comprehensive IT audit checklist.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'it audit, checklist, compliance' },
      { property: 'og:title', content: 'IT Audit Checklist | Damia Technologies' },
      { property: 'og:description', content: 'Ensure compliance and security with our comprehensive IT audit checklist.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/it-audit-checklist.png' }
    ]);
  }
}
