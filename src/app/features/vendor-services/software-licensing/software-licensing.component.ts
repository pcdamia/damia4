import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-software-licensing',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './software-licensing.component.html',
  styleUrls: ['./software-licensing.component.scss']
})
export class SoftwareLicensingComponent {
  readonly content = {
    title: 'Software Licensing',
    category: 'Licensing',
    image: 'assets/vendor/vendor-software-licensing.png',
    icon: 'verified',
    sections: [
      {
        title: 'Expert Licensing Management',
        content: `Navigate the complex world of software licensing with our expert guidance. We help you understand licensing models, optimize costs, and ensure compliance with vendor agreements to avoid costly penalties.`
      },
      {
        title: 'License Optimization',
        content: `Analyze your software usage and licensing to identify cost-saving opportunities. We help you right-size your licenses, consolidate agreements, and eliminate unused or redundant licenses.`
      },
      {
        title: 'Compliance & Audit Support',
        content: `Stay compliant with vendor licensing requirements. We help you prepare for vendor audits, maintain accurate license inventories, and ensure your organization meets all licensing obligations.`
      },
      {
        title: 'Volume Licensing Programs',
        content: `Access to volume licensing programs that provide significant cost savings. We help you enroll in Microsoft, Adobe, and other vendor volume licensing programs to reduce per-seat costs.`
      },
      {
        title: 'Renewal Management',
        content: `Proactive management of software license renewals to avoid service interruptions. We track renewal dates, negotiate terms, and ensure timely renewals to maintain uninterrupted access to your software.`
      }
    ],
    features: [
      'License optimization',
      'Compliance management',
      'Audit support',
      'Volume licensing',
      'Renewal tracking',
      'Cost analysis',
      'Vendor negotiations',
      'License inventory management'
    ]
  };
}

