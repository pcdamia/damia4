import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-data-center',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './data-center.component.html',
  styleUrls: ['./data-center.component.scss']
})
export class DataCenterComponent {
  readonly content = {
    title: 'Data Center Services',
    category: 'Data Center',
    image: 'assets/infrastructure/infrastructure-data-center.png',
    icon: 'storage',
    sections: [
      {
        title: 'Data Center Design & Setup',
        content: `Complete data center design and implementation services. We plan and build data center infrastructure that optimizes space, power, cooling, and connectivity for maximum efficiency and reliability.`
      },
      {
        title: 'Power & Cooling Solutions',
        content: `Efficient power distribution and cooling systems designed for your data center. We implement UPS systems, backup generators, precision cooling, and environmental monitoring to ensure optimal operating conditions.`
      },
      {
        title: 'Rack Management & Organization',
        content: `Professional rack installation, cable management, and organization. Clean, labeled, and documented infrastructure that makes maintenance and troubleshooting easier while improving airflow and cooling efficiency.`
      },
      {
        title: 'Monitoring & Management',
        content: `Comprehensive monitoring of data center infrastructure including temperature, humidity, power consumption, and equipment health. Real-time alerts and reporting help prevent issues before they impact operations.`
      },
      {
        title: 'Scalability & Future Planning',
        content: `Data center designs that grow with your business. We plan for future expansion, technology upgrades, and capacity increases, ensuring your data center infrastructure can scale without major redesigns.`
      }
    ],
    features: [
      'Data center design',
      'Power and cooling systems',
      'Rack installation',
      'Cable management',
      'Environmental monitoring',
      'Infrastructure organization',
      'Scalability planning',
      '24/7 monitoring'
    ]
  };
}

