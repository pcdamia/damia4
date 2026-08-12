import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-cost-optimization-cloud',
  templateUrl: './cost-optimization-cloud.component.html',
  styleUrls: ['./cost-optimization-cloud.component.scss']
})
export class CostOptimizationCloudComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Cost Optimization for Cloud | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Maximize your cloud resources and reduce costs with our optimization strategies.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'cloud optimization, cost reduction, efficiency' },
      { property: 'og:title', content: 'Cost Optimization for Cloud | Damia Technologies' },
      { property: 'og:description', content: 'Maximize your cloud resources and reduce costs with our optimization strategies.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/cost-optimization-cloud.png' }
    ]);
  }
}
