import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

interface InsightCard {
  id: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
}

@Component({
  standalone: true,
  selector: 'app-insights',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './insights.component.html',
  styleUrls: ['./insights.component.scss']
})
export class InsightsComponent {
  readonly insights: InsightCard[] = [
    {
      id: 'smart-office-setup',
      title: 'The Complete Guide to Smart Office Setup',
      description: 'Learn how to transform your workspace with smart technology that increases productivity and reduces costs.',
      category: 'Smart Technology',
      readTime: '5 min read',
      date: '2024-01-15',
      image: 'assets/insights/smart-office.png'
    },
    {
      id: 'network-security',
      title: 'Essential Network Security for Small Businesses',
      description: 'Protect your business with these fundamental network security practices that every organization should implement.',
      category: 'Security',
      readTime: '7 min read',
      date: '2024-01-10',
      image: 'assets/insights/network-security.png'
    },
    {
      id: 'cloud-migration',
      title: 'Cloud Migration Best Practices for Schools',
      description: 'A step-by-step guide to migrating your school\'s infrastructure to the cloud while maintaining security and compliance.',
      category: 'Cloud Computing',
      readTime: '10 min read',
      date: '2024-01-05',
      image: 'assets/insights/data-migration.png'
    },
    {
      id: 'budget-planning',
      title: 'IT Budget Planning for Small Organizations',
      description: 'How to create an effective IT budget that maximizes value while staying within your financial constraints.',
      category: 'Planning',
      readTime: '6 min read',
      date: '2024-01-01',
      image: 'assets/insights/budget-planning.png'
    },
    {
      id: 'remote-work',
      title: 'Building a Secure Remote Work Infrastructure',
      description: 'Essential tools and practices for supporting remote work while maintaining security and productivity.',
      category: 'Remote Work',
      readTime: '8 min read',
      date: '2023-12-28',
      image: 'assets/insights/remote-work.png'
    },
    {
      id: 'data-backup',
      title: 'Data Backup Strategies That Actually Work',
      description: 'Learn the 3-2-1 backup rule and other proven strategies to protect your organization\'s critical data.',
      category: 'Data Protection',
      readTime: '4 min read',
      date: '2023-12-25',
      image: 'assets/insights/budget-planning.png'
    }
  ];
}
