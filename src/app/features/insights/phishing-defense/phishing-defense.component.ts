import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-phishing-defense',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './phishing-defense.component.html',
  styleUrls: ['./phishing-defense.component.scss']
})
export class PhishingDefenseComponent {
  readonly content = {
    title: 'Phishing Defense Strategies for Organizations',
    category: 'Security',
    date: '2025-08-13',
    readTime: '8 min read',
    image: 'assets/insights/network-security.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores phishing defense strategies for organizations and provides practical guidance for implementation.`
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
