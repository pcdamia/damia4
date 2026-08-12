import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-smart-office',
  templateUrl: './smart-office.component.html',
  styleUrls: ['./smart-office.component.scss']
})
export class SmartOfficeComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Smart Office | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Set up a smart office with our comprehensive guide.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'smart office, guide, setup' },
      { property: 'og:title', content: 'Smart Office | Damia Technologies' },
      { property: 'og:description', content: 'Set up a smart office with our comprehensive guide.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/smart-office.png' }
    ]);
  }
}
