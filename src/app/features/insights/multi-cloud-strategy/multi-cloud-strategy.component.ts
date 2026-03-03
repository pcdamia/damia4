import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-multi-cloud-strategy',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './multi-cloud-strategy.component.html',
  styleUrls: ['./multi-cloud-strategy.component.scss']
})
export class MultiCloudStrategyComponent {
  readonly content = {
    title: 'Multi-Cloud Strategy: Avoiding Vendor Lock-In',
    category: 'Cloud Computing',
    date: '2025-03-26',
    readTime: '9 min read',
    image: 'assets/insights/data-migration.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores multi-cloud strategy: avoiding vendor lock-in and provides practical guidance for implementation.`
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
