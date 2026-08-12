import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-ransomware-prevention',
  templateUrl: './ransomware-prevention.component.html',
  styleUrls: ['./ransomware-prevention.component.scss']
})
export class RansomwarePreventionComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Ransomware Prevention | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Stay ahead of ransomware threats with our comprehensive prevention guide.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'ransomware prevention, guide, protection' },
      { property: 'og:title', content: 'Ransomware Prevention | Damia Technologies' },
      { property: 'og:description', content: 'Stay ahead of ransomware threats with our comprehensive prevention guide.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/ransomware-prevention.png' }
    ]);
  }
}
