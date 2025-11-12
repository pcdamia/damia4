import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-server-management',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './server-management.component.html',
  styleUrls: ['./server-management.component.scss']
})
export class ServerManagementComponent {
  readonly content = {
    title: 'Server Management',
    category: 'Servers',
    image: 'assets/infrastructure/infrastructure-server-management.png',
    icon: 'dns',
    sections: [
      {
        title: 'Comprehensive Server Solutions',
        content: `Complete server management services for physical and virtual environments. We handle server setup, configuration, maintenance, and optimization to ensure your servers run efficiently and reliably.`
      },
      {
        title: 'Server Setup & Configuration',
        content: `Professional server installation and configuration tailored to your applications and workloads. We set up Windows Server, Linux, and hybrid environments with proper security, performance tuning, and best practices.`
      },
      {
        title: 'Physical & Virtual Servers',
        content: `Support for both physical and virtual server infrastructures. Whether you need dedicated hardware or virtualized environments, we design and implement server solutions that meet your performance and scalability requirements.`
      },
      {
        title: 'Performance Optimization',
        content: `Continuous monitoring and optimization of server performance. We analyze resource usage, identify bottlenecks, and implement improvements to ensure your servers operate at peak efficiency.`
      },
      {
        title: 'Security & Compliance',
        content: `Enterprise-grade security for your server infrastructure. We implement security hardening, patch management, access controls, and compliance measures to protect your servers and data.`
      }
    ],
    features: [
      'Server installation and setup',
      'Configuration and optimization',
      'Physical and virtual support',
      'Performance monitoring',
      'Security hardening',
      'Patch management',
      'Backup and recovery',
      '24/7 monitoring'
    ]
  };
}

