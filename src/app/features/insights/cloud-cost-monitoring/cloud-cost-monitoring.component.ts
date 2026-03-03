import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-cloud-cost-monitoring',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './cloud-cost-monitoring.component.html',
  styleUrls: ['./cloud-cost-monitoring.component.scss']
})
export class CloudCostMonitoringComponent {
  readonly content = {
    title: 'Cloud Cost Monitoring and Alerting',
    category: 'Cloud Computing',
    date: '2025-07-30',
    readTime: '6 min read',
    image: 'assets/insights/budget-planning.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores cloud cost monitoring and alerting and provides practical guidance for implementation.`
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
