import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-network-performance-optimization',
  templateUrl: './network-performance-optimization.component.html',
  styleUrls: ['./network-performance-optimization.component.scss']
})
export class NetworkPerformanceOptimizationComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Network Performance Optimization | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Enhance your network performance with our optimization techniques.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'network performance, optimization, enhancement' },
      { property: 'og:title', content: 'Network Performance Optimization | Damia Technologies' },
      { property: 'og:description', content: 'Enhance your network performance with our optimization techniques.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/network-performance-optimization.png' }
    ]);
  }
}
