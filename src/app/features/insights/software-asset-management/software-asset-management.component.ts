import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-software-asset-management',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './software-asset-management.component.html',
  styleUrls: ['./software-asset-management.component.scss']
})
export class SoftwareAssetManagementComponent {
  readonly content = {
    title: 'Software Asset Management Best Practices',
    category: 'Planning',
    date: '2025-06-04',
    readTime: '7 min read',
    image: 'assets/insights/budget-planning.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores software asset management best practices and provides practical guidance for implementation.`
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
