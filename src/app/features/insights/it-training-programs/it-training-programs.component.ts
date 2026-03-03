import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-it-training-programs',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './it-training-programs.component.html',
  styleUrls: ['./it-training-programs.component.scss']
})
export class ItTrainingProgramsComponent {
  readonly content = {
    title: 'Building Effective IT Training Programs',
    category: 'Planning',
    date: '2025-08-27',
    readTime: '6 min read',
    image: 'assets/insights/budget-planning.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores building effective it training programs and provides practical guidance for implementation.`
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
