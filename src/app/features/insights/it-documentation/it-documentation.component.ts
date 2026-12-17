import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-it-documentation',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './it-documentation.component.html',
  styleUrls: ['./it-documentation.component.scss']
})
export class ItDocumentationComponent {
  readonly content = {
    title: 'IT Documentation: Why It Matters and How to Start',
    category: 'Planning',
    date: '2025-08-06',
    readTime: '7 min read',
    image: 'assets/insights/budget-planning.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores it documentation: why it matters and how to start and provides practical guidance for implementation.`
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
