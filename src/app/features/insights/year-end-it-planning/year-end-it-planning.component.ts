import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-year-end-it-planning',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './year-end-it-planning.component.html',
  styleUrls: ['./year-end-it-planning.component.scss']
})
export class YearEndItPlanningComponent {
  readonly content = {
    title: 'Year-End IT Planning: Setting Up for Success',
    category: 'Planning',
    date: '2025-10-01',
    readTime: '8 min read',
    image: 'assets/insights/budget-planning.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores year-end it planning: setting up for success and provides practical guidance for implementation.`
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
