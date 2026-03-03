import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-mobile-device-management',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './mobile-device-management.component.html',
  styleUrls: ['./mobile-device-management.component.scss']
})
export class MobileDeviceManagementComponent {
  readonly content = {
    title: 'Mobile Device Management for Schools',
    category: 'Education',
    date: '2025-04-23',
    readTime: '7 min read',
    image: 'assets/insights/remote-work.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores mobile device management for schools and provides practical guidance for implementation.`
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
