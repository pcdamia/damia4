import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-serverless-computing',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './serverless-computing.component.html',
  styleUrls: ['./serverless-computing.component.scss']
})
export class ServerlessComputingComponent {
  readonly content = {
    title: 'Serverless Computing: When and Why to Use It',
    category: 'Cloud Computing',
    date: '2025-05-14',
    readTime: '7 min read',
    image: 'assets/insights/data-migration.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores serverless computing: when and why to use it and provides practical guidance for implementation.`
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
