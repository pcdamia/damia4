import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-year-end-it-planning',
  templateUrl: './year-end-it-planning.component.html',
  styleUrls: ['./year-end-it-planning.component.scss']
})
export class YearEndItPlanningComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Year-End IT Planning | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Set up for success with our year-end IT planning guide.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'year-end it planning, guide, success' },
      { property: 'og:title', content: 'Year-End IT Planning | Damia Technologies' },
      { property: 'og:description', content: 'Set up for success with our year-end IT planning guide.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/year-end-it-planning.png' }
    ]);
  }
}
