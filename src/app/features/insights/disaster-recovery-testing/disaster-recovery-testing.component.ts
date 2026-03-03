import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-disaster-recovery-testing',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './disaster-recovery-testing.component.html',
  styleUrls: ['./disaster-recovery-testing.component.scss']
})
export class DisasterRecoveryTestingComponent {
  readonly content = {
    title: 'Disaster Recovery Testing: Why It Matters',
    category: 'Data Protection',
    date: '2025-06-11',
    readTime: '6 min read',
    image: 'assets/insights/budget-planning.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores disaster recovery testing: why it matters and provides practical guidance for implementation.`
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
