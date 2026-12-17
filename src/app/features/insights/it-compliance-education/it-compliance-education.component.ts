import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-it-compliance-education',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './it-compliance-education.component.html',
  styleUrls: ['./it-compliance-education.component.scss']
})
export class ItComplianceEducationComponent {
  readonly content = {
    title: 'IT Compliance for Educational Institutions',
    category: 'Compliance',
    date: '2025-05-21',
    readTime: '8 min read',
    image: 'assets/insights/budget-planning.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores it compliance for educational institutions and provides practical guidance for implementation.`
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
