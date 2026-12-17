import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-infrastructure-as-code',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './infrastructure-as-code.component.html',
  styleUrls: ['./infrastructure-as-code.component.scss']
})
export class InfrastructureAsCodeComponent {
  readonly content = {
    title: 'Infrastructure as Code: Automating Your IT',
    category: 'Automation',
    date: '2025-08-20',
    readTime: '9 min read',
    image: 'assets/insights/smart-office.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores infrastructure as code: automating your it and provides practical guidance for implementation.`
      },
      {
        title: 'Key Concepts',
        content: `Understanding the fundamental concepts is crucial for successful implementation.`
      },
      {
        title: 'Best Practices',
        content: `Following industry best practices ensures optimal results and reduces common pitfalls.`
      },
      {
        title: 'Implementation Guide',
        content: `A step-by-step approach helps organizations successfully adopt these strategies.`
      }
    ]
  };
}
