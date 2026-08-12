import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-network-segmentation',
  templateUrl: './network-segmentation.component.html',
  styleUrls: ['./network-segmentation.component.scss']
})
export class NetworkSegmentationComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Network Segmentation | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Enhance security with our network segmentation solutions.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'network segmentation, solutions, security' },
      { property: 'og:title', content: 'Network Segmentation | Damia Technologies' },
      { property: 'og:description', content: 'Enhance security with our network segmentation solutions.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/network-segmentation.png' }
    ]);
  }
}
