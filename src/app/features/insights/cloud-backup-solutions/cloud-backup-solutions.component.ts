import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-cloud-backup-solutions',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './cloud-backup-solutions.component.html',
  styleUrls: ['./cloud-backup-solutions.component.scss']
})
export class CloudBackupSolutionsComponent {
  readonly content = {
    title: 'Cloud Backup Solutions: What You Need to Know',
    category: 'Data Protection',
    date: '2025-09-10',
    readTime: '6 min read',
    image: 'assets/insights/budget-planning.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores cloud backup solutions: what you need to know and provides practical guidance for implementation.`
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
