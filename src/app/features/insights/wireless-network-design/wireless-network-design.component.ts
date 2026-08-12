import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-wireless-network-design',
  templateUrl: './wireless-network-design.component.html',
  styleUrls: ['./wireless-network-design.component.scss']
})
export class WirelessNetworkDesignComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Wireless Network Design | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Design a robust wireless network for your office.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'wireless network design, robustness, office' },
      { property: 'og:title', content: 'Wireless Network Design | Damia Technologies' },
      { property: 'og:description', content: 'Design a robust wireless network for your office.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/wireless-network-design.png' }
    ]);
  }
}
