import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-email-security-best-practices',
  templateUrl: './email-security-best-practices.component.html',
  styleUrls: ['./email-security-best-practices.component.scss']
})
export class EmailSecurityBestPracticesComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Email Security Best Practices | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Protect your organization's email communications with our best practices guide.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'email security, best practices, protection' },
      { property: 'og:title', content: 'Email Security Best Practices | Damia Technologies' },
      { property: 'og:description', content: 'Protect your organization's email communications with our best practices guide.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/email-security-best-practices.png' }
    ]);
  }
}
