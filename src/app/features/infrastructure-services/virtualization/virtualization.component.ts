import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-virtualization',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './virtualization.component.html',
  styleUrls: ['./virtualization.component.scss']
})
export class VirtualizationComponent {
  readonly content = {
    title: 'Virtualization Solutions',
    category: 'Virtualization',
    image: 'assets/infrastructure/infrastructure-virtualization.png',
    icon: 'view_module',
    sections: [
      {
        title: 'Server & Desktop Virtualization',
        content: `Maximize hardware utilization and reduce costs with server and desktop virtualization solutions. We implement VMware, Microsoft Hyper-V, and cloud-based virtualization to consolidate infrastructure, improve flexibility, and simplify management.`
      },
      {
        title: 'Virtual Infrastructure Design',
        content: `Strategic design of virtual infrastructure that balances performance, availability, and cost. We plan virtual machine placement, resource allocation, and high-availability configurations to ensure optimal performance and reliability.`
      },
      {
        title: 'Migration & Consolidation',
        content: `Seamless migration from physical to virtual environments. We consolidate multiple physical servers into virtual machines, reducing hardware costs, power consumption, and data center footprint while maintaining or improving performance.`
      },
      {
        title: 'High Availability & Disaster Recovery',
        content: `Virtualization enables cost-effective high availability and disaster recovery solutions. We configure failover clusters, replication, and backup strategies that protect your virtual infrastructure and ensure business continuity.`
      },
      {
        title: 'Performance Optimization',
        content: `Continuous optimization of virtual infrastructure performance. We monitor resource usage, optimize VM configurations, and implement best practices to ensure your virtual environment operates efficiently and meets performance requirements.`
      }
    ],
    features: [
      'Server virtualization',
      'Desktop virtualization',
      'VMware and Hyper-V',
      'Cloud virtualization',
      'High availability',
      'Disaster recovery',
      'Performance optimization',
      'Resource management'
    ]
  };
}

