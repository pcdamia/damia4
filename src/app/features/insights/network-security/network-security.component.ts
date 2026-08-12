import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-network-security',
  templateUrl: './network-security.component.html',
  styleUrls: ['./network-security.component.scss']
})
export class NetworkSecurityComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Network Security | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Ensure essential network security for your small business.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'network security, small businesses, essentials' },
      { property: 'og:title', content: 'Network Security | Damia Technologies' },
      { property: 'og:description', content: 'Ensure essential network security for your small business.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/network-security.png' }
    ]);
  }
}
