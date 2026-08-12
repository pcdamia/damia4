import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-software-asset-management',
  templateUrl: './software-asset-management.component.html',
  styleUrls: ['./software-asset-management.component.scss']
})
export class SoftwareAssetManagementComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Software Asset Management | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Manage your software assets effectively with our best practices.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'software asset management, best practices, effectiveness' },
      { property: 'og:title', content: 'Software Asset Management | Damia Technologies' },
      { property: 'og:description', content: 'Manage your software assets effectively with our best practices.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/software-asset-management.png' }
    ]);
  }
}
