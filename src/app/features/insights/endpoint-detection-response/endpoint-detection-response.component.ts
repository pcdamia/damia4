import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-endpoint-detection-response',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './endpoint-detection-response.component.html',
  styleUrls: ['./endpoint-detection-response.component.scss']
})
export class EndpointDetectionResponseComponent {
  readonly content = {
    title: 'Endpoint Detection and Response (EDR) Essentials',
    category: 'Security',
    date: '2025-04-02',
    readTime: '8 min read',
    image: 'assets/insights/network-security.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores endpoint detection and response (edr) essentials and provides practical guidance for implementation.`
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
