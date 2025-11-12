import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-vendor-management',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './vendor-management.component.html',
  styleUrls: ['./vendor-management.component.scss']
})
export class VendorManagementComponent {
  readonly content = {
    title: 'Vendor Management',
    category: 'Management',
    image: 'assets/vendor/vendor-management.png',
    icon: 'business_center',
    sections: [
      {
        title: 'Comprehensive Vendor Coordination',
        content: `Simplify vendor relationships with our comprehensive management services. We coordinate with multiple vendors, manage contracts, track deliveries, and ensure all vendors meet their commitments and service level agreements.`
      },
      {
        title: 'Contract Management',
        content: `Centralized contract management for all your vendor agreements. We track contract terms, renewal dates, pricing, and service levels to ensure you get the best value and maintain strong vendor relationships.`
      },
      {
        title: 'Performance Monitoring',
        content: `Monitor vendor performance against service level agreements and expectations. We track delivery times, quality metrics, and customer satisfaction to ensure vendors meet their commitments.`
      },
      {
        title: 'Issue Resolution',
        content: `Rapid resolution of vendor-related issues. We act as your liaison with vendors to resolve problems quickly, whether it's delivery delays, quality issues, or service problems.`
      },
      {
        title: 'Strategic Vendor Relationships',
        content: `Build and maintain strategic relationships with key vendors. We negotiate better terms, secure preferred pricing, and ensure vendors understand your business needs for optimal service delivery.`
      }
    ],
    features: [
      'Multi-vendor coordination',
      'Contract management',
      'Performance monitoring',
      'Issue resolution',
      'Relationship management',
      'SLA tracking',
      'Delivery coordination',
      'Strategic negotiations'
    ]
  };
}

