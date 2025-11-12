import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-cloud-management',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './cloud-management.component.html',
  styleUrls: ['./cloud-management.component.scss']
})
export class CloudManagementComponent {
  readonly content = {
    title: 'Cloud Management',
    category: 'Cloud Services',
    image: 'assets/msp/msp-cloud-management.png',
    icon: 'cloud',
    sections: [
      {
        title: 'Expert Cloud Infrastructure Management',
        content: `We manage your cloud infrastructure across AWS, Azure, and Google Cloud Platform. Our team handles everything from initial migration to ongoing optimization, ensuring your cloud resources are configured for performance, security, and cost efficiency.`
      },
      {
        title: 'Cloud Migration Services',
        content: `Seamless migration to the cloud with minimal downtime. We assess your current infrastructure, create a detailed migration plan, and execute the transition while maintaining business continuity. Our migration services include data transfer, application migration, and infrastructure setup.`
      },
      {
        title: 'Cost Optimization',
        content: `Reduce cloud costs through intelligent resource management. We analyze your usage patterns, identify optimization opportunities, implement auto-scaling, and right-size resources to ensure you're only paying for what you need without sacrificing performance.`
      },
      {
        title: 'Security & Compliance',
        content: `Enterprise-grade security for your cloud environment. We implement best practices including identity and access management, encryption, network security, and compliance monitoring to protect your data and meet regulatory requirements.`
      },
      {
        title: '24/7 Cloud Monitoring',
        content: `Continuous monitoring of your cloud infrastructure with real-time alerts and automated responses. We track performance metrics, security events, and cost anomalies to ensure optimal operation and quick issue resolution.`
      }
    ],
    features: [
      'Multi-cloud support',
      'Migration services',
      'Cost optimization',
      'Security management',
      'Performance monitoring',
      'Automated scaling',
      'Backup and disaster recovery',
      'Compliance management'
    ]
  };
}

