import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

interface MSPService {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  icon: string;
}

@Component({
  standalone: true,
  selector: 'app-msp-services',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './msp-services.component.html',
  styleUrls: ['./msp-services.component.scss']
})
export class MSPServicesComponent {
  readonly services: MSPService[] = [
    {
      id: 'managed-it',
      title: 'Managed IT Services',
      description: 'Comprehensive IT management and support to keep your systems running smoothly. Proactive monitoring, maintenance, and expert support.',
      category: 'IT Management',
      image: 'assets/msp/msp-managed-it.png',
      icon: 'computer'
    },
    {
      id: 'cloud-management',
      title: 'Cloud Management',
      description: 'Expert cloud infrastructure management including migration, optimization, and ongoing support for AWS, Azure, and Google Cloud.',
      category: 'Cloud Services',
      image: 'assets/msp/msp-cloud-management.png',
      icon: 'cloud'
    },
    {
      id: 'help-desk',
      title: 'Help Desk Support',
      description: '24/7 technical support for your team. Fast response times, remote assistance, and ticket management to resolve issues quickly.',
      category: 'Support',
      image: 'assets/msp/msp-help-desk.png',
      icon: 'support_agent'
    },
    {
      id: 'network-monitoring',
      title: 'Network Monitoring',
      description: 'Continuous monitoring of your network infrastructure with real-time alerts, performance optimization, and proactive issue resolution.',
      category: 'Infrastructure',
      image: 'assets/msp/msp-network-monitoring.png',
      icon: 'network_check'
    },
    {
      id: 'backup-solutions',
      title: 'Backup Solutions',
      description: 'Automated backup and disaster recovery solutions to protect your critical data and ensure business continuity.',
      category: 'Data Protection',
      image: 'assets/msp/msp-backup-solutions.png',
      icon: 'backup'
    },
    {
      id: 'automation-ai',
      title: 'Automation & AI Agent Development',
      description: 'Custom automation solutions and AI agents to streamline workflows, reduce manual tasks, and enhance productivity through intelligent automation.',
      category: 'Automation',
      image: 'assets/msp/msp-automation-ai.png',
      icon: 'smart_toy'
    }
  ];
}

