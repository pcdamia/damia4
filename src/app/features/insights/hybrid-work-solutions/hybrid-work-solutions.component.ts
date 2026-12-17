import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-hybrid-work-solutions',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './hybrid-work-solutions.component.html',
  styleUrls: ['./hybrid-work-solutions.component.scss']
})
export class HybridWorkSolutionsComponent {
  readonly content = {
    title: 'Hybrid Work Solutions: Best of Both Worlds',
    category: 'Remote Work',
    date: '2025-05-07',
    readTime: '8 min read',
    image: 'assets/insights/remote-work.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores hybrid work solutions: best of both worlds and provides practical guidance for implementation.`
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
