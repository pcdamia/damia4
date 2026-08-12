import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-endpoint-detection-response',
  templateUrl: './endpoint-detection-response.component.html',
  styleUrls: ['./endpoint-detection-response.component.scss']
})
export class EndpointDetectionResponseComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Endpoint Detection & Response | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Implement effective endpoint detection and response strategies for your organization.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'endpoint detection, response, security' },
      { property: 'og:title', content: 'Endpoint Detection & Response | Damia Technologies' },
      { property: 'og:description', content: 'Implement effective endpoint detection and response strategies for your organization.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/endpoint-detection-response.png' }
    ]);
  }
}
