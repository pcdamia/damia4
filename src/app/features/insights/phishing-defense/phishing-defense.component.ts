import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-phishing-defense',
  templateUrl: './phishing-defense.component.html',
  styleUrls: ['./phishing-defense.component.scss']
})
export class PhishingDefenseComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Phishing Defense | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Protect your organization from phishing attacks with our defense strategies.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'phishing defense, protection, strategies' },
      { property: 'og:title', content: 'Phishing Defense | Damia Technologies' },
      { property: 'og:description', content: 'Protect your organization from phishing attacks with our defense strategies.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/phishing-defense.png' }
    ]);
  }
}
