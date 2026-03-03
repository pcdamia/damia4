import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-it-audit-checklist',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './it-audit-checklist.component.html',
  styleUrls: ['./it-audit-checklist.component.scss']
})
export class ItAuditChecklistComponent {
  readonly content = {
    title: 'IT Audit Checklist for Small Organizations',
    category: 'Compliance',
    date: '2025-11-18',
    readTime: '6 min read',
    image: 'assets/insights/budget-planning.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores it audit checklist for small organizations and provides practical guidance for implementation.`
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
