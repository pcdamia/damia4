import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-cost-optimization-cloud',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './cost-optimization-cloud.component.html',
  styleUrls: ['./cost-optimization-cloud.component.scss']
})
export class CostOptimizationCloudComponent {
  readonly content = {
    title: 'Cloud Cost Optimization Strategies',
    category: 'Cloud Computing',
    date: '2025-04-16',
    readTime: '6 min read',
    image: 'assets/insights/budget-planning.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores cloud cost optimization strategies and provides practical guidance for implementation.`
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
