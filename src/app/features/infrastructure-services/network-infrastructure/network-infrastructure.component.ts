import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-network-infrastructure',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './network-infrastructure.component.html',
  styleUrls: ['./network-infrastructure.component.scss']
})
export class NetworkInfrastructureComponent {
  readonly content = {
    title: 'Network Infrastructure',
    category: 'Networking',
    image: 'assets/infrastructure/infrastructure-network.png',
    icon: 'router',
    sections: [
      {
        title: 'Complete Network Design & Implementation',
        content: `We design and implement comprehensive network infrastructure solutions tailored to your business needs. From small office networks to enterprise-wide deployments, we create scalable, reliable networks that support your operations and growth.`
      },
      {
        title: 'Network Architecture Planning',
        content: `Strategic network architecture design that considers current needs and future growth. We analyze your requirements, traffic patterns, and business goals to create an optimal network topology that balances performance, security, and cost.`
      },
      {
        title: 'Hardware Selection & Installation',
        content: `Expert selection and installation of network hardware including switches, routers, firewalls, and access points. We work with leading vendors to ensure you get the right equipment for your specific requirements and budget.`
      },
      {
        title: 'Network Security Integration',
        content: `Built-in security from the ground up. Our network designs include firewalls, intrusion detection systems, VLAN segmentation, and access controls to protect your infrastructure and data from threats.`
      },
      {
        title: 'Ongoing Network Management',
        content: `Continuous monitoring and management of your network infrastructure. We handle configuration updates, performance optimization, troubleshooting, and capacity planning to ensure your network remains reliable and efficient.`
      }
    ],
    features: [
      'Network design and planning',
      'Hardware installation',
      'Configuration and setup',
      'Security integration',
      'Performance optimization',
      'Network monitoring',
      'Troubleshooting and support',
      'Scalability planning'
    ]
  };
}

