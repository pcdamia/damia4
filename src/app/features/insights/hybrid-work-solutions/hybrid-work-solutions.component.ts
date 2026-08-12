import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-hybrid-work-solutions',
  templateUrl: './hybrid-work-solutions.component.html',
  styleUrls: ['./hybrid-work-solutions.component.scss']
})
export class HybridWorkSolutionsComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Hybrid Work Solutions | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Support your hybrid work environment with our comprehensive solutions.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'hybrid work, solutions, productivity' },
      { property: 'og:title', content: 'Hybrid Work Solutions | Damia Technologies' },
      { property: 'og:description', content: 'Support your hybrid work environment with our comprehensive solutions.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/hybrid-work-solutions.png' }
    ]);
  }
}
