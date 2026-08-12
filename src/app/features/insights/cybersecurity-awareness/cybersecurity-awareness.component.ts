import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-cybersecurity-awareness',
  templateUrl: './cybersecurity-awareness.component.html',
  styleUrls: ['./cybersecurity-awareness.component.scss']
})
export class CybersecurityAwarenessComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Cybersecurity Awareness | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Stay ahead of cyber threats with our comprehensive cybersecurity awareness training.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'cybersecurity, awareness, training' },
      { property: 'og:title', content: 'Cybersecurity Awareness | Damia Technologies' },
      { property: 'og:description', content: 'Stay ahead of cyber threats with our comprehensive cybersecurity awareness training.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/cybersecurity-awareness.png' }
    ]);
  }
}
