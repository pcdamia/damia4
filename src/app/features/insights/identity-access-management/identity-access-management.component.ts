import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-identity-access-management',
  templateUrl: './identity-access-management.component.html',
  styleUrls: ['./identity-access-management.component.scss']
})
export class IdentityAccessManagementComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Identity & Access Management | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Enhance your organization's security with our identity and access management solutions.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'identity management, access control, security' },
      { property: 'og:title', content: 'Identity & Access Management | Damia Technologies' },
      { property: 'og:description', content: 'Enhance your organization's security with our identity and access management solutions.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/identity-access-management.png' }
    ]);
  }
}
