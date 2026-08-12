import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-cloud-cost-monitoring',
  templateUrl: './cloud-cost-monitoring.component.html',
  styleUrls: ['./cloud-cost-monitoring.component.scss']
})
export class CloudCostMonitoringComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Cloud Cost Monitoring | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Optimize your cloud spending with our cost monitoring tools and insights.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'cloud cost, monitoring, optimization' },
      { property: 'og:title', content: 'Cloud Cost Monitoring | Damia Technologies' },
      { property: 'og:description', content: 'Optimize your cloud spending with our cost monitoring tools and insights.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/cloud-cost-monitoring.png' }
    ]);
  }
}
