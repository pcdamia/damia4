import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-iot-security',
  templateUrl: './iot-security.component.html',
  styleUrls: ['./iot-security.component.scss']
})
export class IotSecurityComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('IoT Security | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Protect your IoT devices and networks with our security solutions.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'iot security, protection, devices' },
      { property: 'og:title', content: 'IoT Security | Damia Technologies' },
      { property: 'og:description', content: 'Protect your IoT devices and networks with our security solutions.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/iot-security.png' }
    ]);
  }
}
