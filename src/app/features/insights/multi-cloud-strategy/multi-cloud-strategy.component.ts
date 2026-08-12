import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-multi-cloud-strategy',
  templateUrl: './multi-cloud-strategy.component.html',
  styleUrls: ['./multi-cloud-strategy.component.scss']
})
export class MultiCloudStrategyComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Multi-Cloud Strategy | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Avoid vendor lock-in with our multi-cloud strategy solutions.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'multi-cloud strategy, solutions, vendor lock-in' },
      { property: 'og:title', content: 'Multi-Cloud Strategy | Damia Technologies' },
      { property: 'og:description', content: 'Avoid vendor lock-in with our multi-cloud strategy solutions.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/multi-cloud-strategy.png' }
    ]);
  }
}
