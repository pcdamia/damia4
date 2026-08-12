import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-serverless-computing',
  templateUrl: './serverless-computing.component.html',
  styleUrls: ['./serverless-computing.component.scss']
})
export class ServerlessComputingComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Serverless Computing | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Explore the benefits of serverless computing with our guide.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'serverless computing, guide, benefits' },
      { property: 'og:title', content: 'Serverless Computing | Damia Technologies' },
      { property: 'og:description', content: 'Explore the benefits of serverless computing with our guide.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/serverless-computing.png' }
    ]);
  }
}
