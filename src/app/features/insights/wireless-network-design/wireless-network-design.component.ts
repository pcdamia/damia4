import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-wireless-network-design',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './wireless-network-design.component.html',
  styleUrls: ['./wireless-network-design.component.scss']
})
export class WirelessNetworkDesignComponent {
  readonly content = {
    title: 'Wireless Network Design for Modern Offices',
    category: 'Infrastructure',
    date: '2025-07-16',
    readTime: '8 min read',
    image: 'assets/insights/network-security.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores wireless network design for modern offices and provides practical guidance for implementation.`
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
