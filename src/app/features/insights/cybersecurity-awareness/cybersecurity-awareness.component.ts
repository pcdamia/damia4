import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-cybersecurity-awareness',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './cybersecurity-awareness.component.html',
  styleUrls: ['./cybersecurity-awareness.component.scss']
})
export class CybersecurityAwarenessComponent {
  readonly content = {
    title: 'Building a Cybersecurity Awareness Culture',
    category: 'Security',
    date: '2025-10-15',
    readTime: '7 min read',
    image: 'assets/insights/network-security.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores building a cybersecurity awareness culture and provides practical guidance for implementation.`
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
