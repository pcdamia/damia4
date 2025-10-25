import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-smart-office',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './smart-office.component.html',
  styleUrls: ['./smart-office.component.scss']
})
export class SmartOfficeComponent {
  readonly content = {
    title: 'The Complete Guide to Smart Office Setup',
    category: 'Smart Technology',
    date: '2024-01-15',
    readTime: '5 min read',
    image: 'assets/insights/smart-office.png',
    sections: [
      {
        title: 'Why Smart Offices Matter',
        content: `Smart office technology isn't just about having the latest gadgets—it's about creating an environment that enhances productivity, reduces costs, and improves employee satisfaction. Studies show that smart offices can increase productivity by up to 25% while reducing energy costs by 30%.`
      },
      {
        title: 'Essential Smart Office Components',
        content: `Start with the basics: smart lighting systems that adjust based on natural light, intelligent HVAC controls that learn usage patterns, and automated security systems. These foundational elements provide immediate ROI while setting the stage for more advanced integrations.`
      },
      {
        title: 'Implementation Strategy',
        content: `Begin with a pilot program in one department or floor. This approach allows you to test systems, train staff, and measure results before rolling out company-wide. Focus on systems that integrate well with your existing infrastructure.`
      },
      {
        title: 'ROI and Benefits',
        content: `Smart offices typically see 15-25% reduction in energy costs, 20-30% improvement in space utilization, and significant increases in employee satisfaction. The key is choosing the right technologies for your specific needs and ensuring proper implementation.`
      }
    ]
  };
}
