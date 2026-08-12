import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-infrastructure-as-code',
  templateUrl: './infrastructure-as-code.component.html',
  styleUrls: ['./infrastructure-as-code.component.scss']
})
export class InfrastructureAsCodeComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Infrastructure as Code | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Streamline your infrastructure management with our infrastructure as code solutions.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'infrastructure as code, automation, efficiency' },
      { property: 'og:title', content: 'Infrastructure as Code | Damia Technologies' },
      { property: 'og:description', content: 'Streamline your infrastructure management with our infrastructure as code solutions.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/infrastructure-as-code.png' }
    ]);
  }
}
