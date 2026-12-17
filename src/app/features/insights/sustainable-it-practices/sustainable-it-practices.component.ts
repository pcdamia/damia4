import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-sustainable-it-practices',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './sustainable-it-practices.component.html',
  styleUrls: ['./sustainable-it-practices.component.scss']
})
export class SustainableItPracticesComponent {
  readonly content = {
    title: 'Sustainable IT Practices for Modern Organizations',
    category: 'Sustainability',
    date: '2025-03-19',
    readTime: '7 min read',
    image: 'assets/insights/budget-planning.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores sustainable it practices for modern organizations and provides practical guidance for implementation.`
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
