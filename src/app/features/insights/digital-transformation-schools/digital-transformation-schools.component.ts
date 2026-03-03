import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-digital-transformation-schools',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './digital-transformation-schools.component.html',
  styleUrls: ['./digital-transformation-schools.component.scss']
})
export class DigitalTransformationSchoolsComponent {
  readonly content = {
    title: 'Digital Transformation in K-12 Education',
    category: 'Education',
    date: '2025-04-09',
    readTime: '10 min read',
    image: 'assets/insights/smart-office.png',
    sections: [
      {
        title: 'Introduction',
        content: `This article explores digital transformation in k-12 education and provides practical guidance for implementation.`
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
