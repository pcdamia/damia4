import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-email-security-best-practices',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './email-security-best-practices.component.html',
  styleUrls: ['./email-security-best-practices.component.scss']
})
export class EmailSecurityBestPracticesComponent {
  readonly content = {
    title: 'Email Security Best Practices',
    category: 'Security',
    date: '2025-07-02',
    readTime: '7 min read',
    image: 'assets/insights/network-security.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores email security best practices and provides practical guidance for implementation.`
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
