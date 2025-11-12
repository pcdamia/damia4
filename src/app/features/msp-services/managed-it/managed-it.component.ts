import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-managed-it',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './managed-it.component.html',
  styleUrls: ['./managed-it.component.scss']
})
export class ManagedItComponent {
  readonly content = {
    title: 'Managed IT Services',
    category: 'IT Management',
    image: 'assets/msp/msp-managed-it.png',
    icon: 'computer',
    sections: [
      {
        title: 'Comprehensive IT Management',
        content: `Our managed IT services provide complete oversight of your technology infrastructure. We handle everything from daily maintenance to strategic planning, allowing you to focus on your core business operations while we ensure your IT systems run smoothly and efficiently.`
      },
      {
        title: 'Proactive Monitoring & Maintenance',
        content: `We monitor your systems 24/7 to identify and resolve issues before they impact your business. Our proactive approach includes automated updates, security patches, performance optimization, and regular health checks to keep your infrastructure running at peak performance.`
      },
      {
        title: 'Expert Support Team',
        content: `Access to our experienced IT professionals whenever you need them. Our team provides remote support, on-site assistance when required, and strategic guidance to help you make informed technology decisions that align with your business goals.`
      },
      {
        title: 'Cost-Effective Solutions',
        content: `Reduce IT costs while improving service quality. Our managed services model eliminates the need for a full in-house IT department, providing enterprise-level expertise at a fraction of the cost. Predictable monthly pricing helps with budget planning.`
      },
      {
        title: 'Scalable Services',
        content: `As your business grows, our services scale with you. Whether you're adding new locations, employees, or technology, we adapt our services to meet your changing needs without requiring major infrastructure changes or investments.`
      }
    ],
    features: [
      '24/7 system monitoring',
      'Proactive maintenance',
      'Remote and on-site support',
      'Strategic IT planning',
      'Vendor management',
      'Performance optimization',
      'Security management',
      'Cost-effective pricing'
    ]
  };
}

