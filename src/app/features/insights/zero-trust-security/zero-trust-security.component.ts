import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-zero-trust-security',
  templateUrl: './zero-trust-security.component.html',
  styleUrls: ['./zero-trust-security.component.scss']
})
export class ZeroTrustSecurityComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Zero Trust Security | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Implement zero trust security architecture for your organization.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'zero trust security, architecture, implementation' },
      { property: 'og:title', content: 'Zero Trust Security | Damia Technologies' },
      { property: 'og:description', content: 'Implement zero trust security architecture for your organization.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/zero-trust-security.png' }
    ]);
  }
}
