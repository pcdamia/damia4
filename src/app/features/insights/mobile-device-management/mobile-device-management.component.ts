import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-mobile-device-management',
  templateUrl: './mobile-device-management.component.html',
  styleUrls: ['./mobile-device-management.component.scss']
})
export class MobileDeviceManagementComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Mobile Device Management | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Manage your mobile devices effectively with our solutions.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'mobile device management, solutions, effectiveness' },
      { property: 'og:title', content: 'Mobile Device Management | Damia Technologies' },
      { property: 'og:description', content: 'Manage your mobile devices effectively with our solutions.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/mobile-device-management.png' }
    ]);
  }
}
