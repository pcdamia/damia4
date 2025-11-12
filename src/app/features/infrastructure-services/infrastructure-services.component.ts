import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

interface InfrastructureService {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  icon: string;
}

@Component({
  standalone: true,
  selector: 'app-infrastructure-services',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './infrastructure-services.component.html',
  styleUrls: ['./infrastructure-services.component.scss']
})
export class InfrastructureServicesComponent {
  readonly services: InfrastructureService[] = [
    {
      id: 'network-infrastructure',
      title: 'Network Infrastructure',
      description: 'Complete network design, installation, and management. From cable runs to wireless networks, we build robust infrastructure that supports your business needs.',
      category: 'Networking',
      image: 'assets/infrastructure/infrastructure-network.png',
      icon: 'router'
    },
    {
      id: 'server-management',
      title: 'Server Management',
      description: 'Comprehensive server setup, configuration, and ongoing management. Physical and virtual server solutions tailored to your requirements.',
      category: 'Servers',
      image: 'assets/infrastructure/infrastructure-server-management.png',
      icon: 'dns'
    },
    {
      id: 'data-center',
      title: 'Data Center Services',
      description: 'Data center design, setup, and management. Optimize your data center infrastructure for performance, efficiency, and reliability.',
      category: 'Data Center',
      image: 'assets/infrastructure/infrastructure-data-center.png',
      icon: 'storage'
    },
    {
      id: 'cabling-installation',
      title: 'Cabling & Installation',
      description: 'Professional structured cabling solutions including Cat6, fiber optic, and low-voltage installations. Clean, organized, and standards-compliant installations.',
      category: 'Installation',
      image: 'assets/infrastructure/infrastructure-cabling.png',
      icon: 'cable'
    },
    {
      id: 'wireless-networks',
      title: 'Wireless Networks',
      description: 'Enterprise-grade wireless network design and deployment. High-performance Wi-Fi solutions for offices, campuses, and large facilities.',
      category: 'Wireless',
      image: 'assets/infrastructure/infrastructure-wireless.png',
      icon: 'wifi'
    },
    {
      id: 'virtualization',
      title: 'Virtualization Solutions',
      description: 'Server and desktop virtualization to maximize hardware utilization, improve flexibility, and reduce costs. VMware, Hyper-V, and cloud virtualization.',
      category: 'Virtualization',
      image: 'assets/infrastructure/infrastructure-virtualization.png',
      icon: 'view_module'
    }
  ];
}

