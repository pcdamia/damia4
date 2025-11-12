import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-wireless-networks',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './wireless-networks.component.html',
  styleUrls: ['./wireless-networks.component.scss']
})
export class WirelessNetworksComponent {
  readonly content = {
    title: 'Wireless Networks',
    category: 'Wireless',
    image: 'assets/infrastructure/infrastructure-wireless.png',
    icon: 'wifi',
    sections: [
      {
        title: 'Enterprise-Grade Wi-Fi Solutions',
        content: `High-performance wireless network design and deployment for offices, campuses, and large facilities. We create seamless Wi-Fi coverage that supports high device density and bandwidth-intensive applications.`
      },
      {
        title: 'Site Surveys & Planning',
        content: `Comprehensive wireless site surveys to identify optimal access point placement. We analyze building layout, materials, interference sources, and usage patterns to design wireless networks that deliver reliable coverage and performance.`
      },
      {
        title: 'Advanced Access Point Deployment',
        content: `Installation of enterprise-grade access points from leading manufacturers. We configure and deploy access points with proper channel planning, power management, and roaming optimization for seamless connectivity.`
      },
      {
        title: 'Security & Access Control',
        content: `Secure wireless networks with WPA3 encryption, guest network isolation, and advanced access controls. We implement authentication systems, bandwidth management, and monitoring to protect your network and manage access.`
      },
      {
        title: 'Performance Optimization',
        content: `Continuous optimization of wireless network performance. We monitor signal strength, interference, and usage patterns to fine-tune access point configurations and ensure optimal performance for all connected devices.`
      }
    ],
    features: [
      'Site surveys and planning',
      'Access point deployment',
      'WPA3 security',
      'Guest network support',
      'Bandwidth management',
      'Performance monitoring',
      'Seamless roaming',
      'High-density support'
    ]
  };
}

