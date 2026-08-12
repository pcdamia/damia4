import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-containerization-basics',
  templateUrl: './containerization-basics.component.html',
  styleUrls: ['./containerization-basics.component.scss']
})
export class ContainerizationBasicsComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Containerization Basics | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Understand the fundamentals of containerization and its benefits for modern applications.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'containerization, Docker, Kubernetes' },
      { property: 'og:title', content: 'Containerization Basics | Damia Technologies' },
      { property: 'og:description', content: 'Understand the fundamentals of containerization and its benefits for modern applications.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/containerization-basics.png' }
    ]);
  }
}
