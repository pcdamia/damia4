import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-identity-access-management',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './identity-access-management.component.html',
  styleUrls: ['./identity-access-management.component.scss']
})
export class IdentityAccessManagementComponent {
  readonly content = {
    title: 'Identity and Access Management (IAM) Fundamentals',
    category: 'Security',
    date: '2025-07-23',
    readTime: '7 min read',
    image: 'assets/insights/network-security.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores identity and access management (iam) fundamentals and provides practical guidance for implementation.`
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
