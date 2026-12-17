import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-it-procurement-best-practices',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './it-procurement-best-practices.component.html',
  styleUrls: ['./it-procurement-best-practices.component.scss']
})
export class ItProcurementBestPracticesComponent {
  readonly content = {
    title: 'IT Procurement Best Practices',
    category: 'Planning',
    date: '2025-09-17',
    readTime: '7 min read',
    image: 'assets/insights/budget-planning.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores it procurement best practices and provides practical guidance for implementation.`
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
