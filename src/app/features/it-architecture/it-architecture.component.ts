import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

interface ArchitectureService {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

interface ArchitectureProcess {
  step: number;
  title: string;
  description: string;
  icon: string;
}

@Component({
  standalone: true,
  selector: 'app-it-architecture',
  imports: [CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './it-architecture.component.html',
  styleUrls: ['./it-architecture.component.scss']
})
export class ItArchitectureComponent {
  services: ArchitectureService[] = [
    {
      id: 'network-design',
      title: 'Network Design & Setup',
      description: 'Comprehensive network architecture planning and implementation for businesses of all sizes.',
      icon: 'router',
      features: [
        'Network topology design and planning',
        'Router and switch configuration',
        'VLAN setup and management',
        'Network security implementation',
        'Performance optimization',
        'Scalability planning'
      ]
    },
    {
      id: 'node-setup',
      title: 'Node Setup & Management',
      description: 'Professional setup and configuration of network nodes, servers, and endpoints.',
      icon: 'dns',
      features: [
        'Server installation and configuration',
        'Domain controller setup',
        'DNS and DHCP configuration',
        'Active Directory implementation',
        'File server setup',
        'Backup server configuration'
      ]
    },
    {
      id: 'infrastructure-planning',
      title: 'Infrastructure Planning',
      description: 'Strategic planning for scalable and reliable IT infrastructure solutions.',
      icon: 'account_tree',
      features: [
        'Current state assessment',
        'Future growth planning',
        'Technology roadmap development',
        'Budget and resource planning',
        'Risk assessment and mitigation',
        'Compliance and security planning'
      ]
    },
    {
      id: 'cloud-architecture',
      title: 'Cloud Architecture',
      description: 'Design and implementation of cloud-based solutions and hybrid infrastructure.',
      icon: 'cloud',
      features: [
        'Cloud migration planning',
        'Hybrid cloud setup',
        'Cloud security configuration',
        'Cost optimization strategies',
        'Disaster recovery planning',
        'Cloud monitoring and management'
      ]
    },
    {
      id: 'security-architecture',
      title: 'Security Architecture',
      description: 'Comprehensive security framework design and implementation for your IT environment.',
      icon: 'security',
      features: [
        'Security policy development',
        'Firewall configuration',
        'Intrusion detection setup',
        'Access control implementation',
        'Security monitoring',
        'Incident response planning'
      ]
    },
    {
      id: 'data-architecture',
      title: 'Data Architecture',
      description: 'Design and implementation of data storage, management, and backup solutions.',
      icon: 'storage',
      features: [
        'Database design and setup',
        'Data backup strategies',
        'Data recovery planning',
        'Data migration services',
        'Storage optimization',
        'Data security implementation'
      ]
    }
  ];

  process: ArchitectureProcess[] = [
    {
      step: 1,
      title: 'Assessment & Analysis',
      description: 'We begin by thoroughly analyzing your current IT environment, business requirements, and growth objectives.',
      icon: 'search'
    },
    {
      step: 2,
      title: 'Design & Planning',
      description: 'Our team creates a comprehensive IT architecture plan tailored to your specific needs and budget.',
      icon: 'architecture'
    },
    {
      step: 3,
      title: 'Implementation',
      description: 'We implement the designed architecture with minimal disruption to your business operations.',
      icon: 'build'
    },
    {
      step: 4,
      title: 'Testing & Optimization',
      description: 'Rigorous testing ensures everything works perfectly, followed by performance optimization.',
      icon: 'speed'
    },
    {
      step: 5,
      title: 'Documentation & Training',
      description: 'Complete documentation and staff training ensure you can effectively manage your new infrastructure.',
      icon: 'school'
    },
    {
      step: 6,
      title: 'Ongoing Support',
      description: 'Continuous monitoring and support to keep your IT architecture running smoothly and securely.',
      icon: 'support'
    }
  ];

  benefits = [
    {
      title: 'Scalability',
      description: 'Designed to grow with your business',
      icon: 'trending_up'
    },
    {
      title: 'Reliability',
      description: 'Redundant systems ensure uptime',
      icon: 'verified'
    },
    {
      title: 'Security',
      description: 'Multi-layered security protection',
      icon: 'shield'
    },
    {
      title: 'Performance',
      description: 'Optimized for speed and efficiency',
      icon: 'speed'
    },
    {
      title: 'Cost-Effective',
      description: 'Right-sized solutions for your budget',
      icon: 'savings'
    },
    {
      title: 'Future-Proof',
      description: 'Built with tomorrow\'s technology in mind',
      icon: 'schedule'
    }
  ];
}
