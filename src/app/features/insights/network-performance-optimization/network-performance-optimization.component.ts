import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-network-performance-optimization',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './network-performance-optimization.component.html',
  styleUrls: ['./network-performance-optimization.component.scss']
})
export class NetworkPerformanceOptimizationComponent {
  readonly content = {
    title: 'Network Performance Optimization Techniques',
    category: 'Infrastructure',
    date: '2025-05-28',
    readTime: '6 min read',
    image: 'assets/insights/network-security.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores network performance optimization techniques and provides practical guidance for implementation.`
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
