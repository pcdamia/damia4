import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-network-monitoring',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './network-monitoring.component.html',
  styleUrls: ['./network-monitoring.component.scss']
})
export class NetworkMonitoringComponent {
  readonly content = {
    title: 'Network Monitoring',
    category: 'Infrastructure',
    image: 'assets/msp/msp-network-monitoring.png',
    icon: 'network_check',
    sections: [
      {
        title: 'Continuous Infrastructure Monitoring',
        content: `Real-time monitoring of your entire network infrastructure including servers, switches, routers, and connected devices. We track performance metrics, availability, and health status to ensure optimal network operation.`
      },
      {
        title: 'Proactive Issue Detection',
        content: `Identify and resolve network issues before they impact your business. Our monitoring systems detect anomalies, performance degradation, and potential failures, allowing us to take corrective action proactively.`
      },
      {
        title: 'Real-Time Alerts & Notifications',
        content: `Instant alerts when issues are detected. Configure custom alert thresholds and notification channels to ensure the right people are informed immediately when action is needed.`
      },
      {
        title: 'Performance Analytics & Reporting',
        content: `Comprehensive reporting and analytics to understand your network's performance trends. Regular reports help you make informed decisions about capacity planning, upgrades, and optimization.`
      },
      {
        title: 'Capacity Planning',
        content: `Predict future network needs based on usage trends and growth patterns. Our monitoring data helps you plan for expansion, upgrades, and resource allocation to avoid bottlenecks and ensure scalability.`
      }
    ],
    features: [
      '24/7 monitoring',
      'Real-time alerts',
      'Performance analytics',
      'Capacity planning',
      'Custom dashboards',
      'Historical reporting',
      'Multi-vendor support',
      'Automated responses'
    ]
  };
}

