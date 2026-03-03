import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-containerization-basics',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './containerization-basics.component.html',
  styleUrls: ['./containerization-basics.component.scss']
})
export class ContainerizationBasicsComponent {
  readonly content = {
    title: 'Containerization Basics: Docker and Kubernetes',
    category: 'Cloud Computing',
    date: '2025-06-25',
    readTime: '9 min read',
    image: 'assets/insights/data-migration.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores containerization basics: docker and kubernetes and provides practical guidance for implementation.`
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
