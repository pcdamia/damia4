import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-ai-powered-support',
  templateUrl: './ai-powered-support.component.html',
  styleUrls: ['./ai-powered-support.component.scss']
})
export class AiPoweredSupportComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('AI-Powered Support | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Learn how AI can enhance your support services and improve customer satisfaction.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'AI, support, customer service, automation' },
      { property: 'og:title', content: 'AI-Powered Support | Damia Technologies' },
      { property: 'og:description', content: 'Learn how AI can enhance your support services and improve customer satisfaction.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/ai-powered-support.png' }
    ]);
  }
}
