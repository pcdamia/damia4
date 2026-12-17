import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-it-vendor-management',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './it-vendor-management.component.html',
  styleUrls: ['./it-vendor-management.component.scss']
})
export class ItVendorManagementComponent {
  readonly content = {
    title: 'IT Vendor Management: Building Strong Partnerships',
    category: 'Planning',
    date: '2025-07-09',
    readTime: '6 min read',
    image: 'assets/insights/budget-planning.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores it vendor management: building strong partnerships and provides practical guidance for implementation.`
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
