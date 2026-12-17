import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-ransomware-prevention',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './ransomware-prevention.component.html',
  styleUrls: ['./ransomware-prevention.component.scss']
})
export class RansomwarePreventionComponent {
  readonly content = {
    title: 'Ransomware Prevention: A Comprehensive Guide',
    category: 'Security',
    date: '2025-04-30',
    readTime: '9 min read',
    image: 'assets/insights/network-security.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores ransomware prevention: a comprehensive guide and provides practical guidance for implementation.`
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
