import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

interface VendorService {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  icon: string;
}

@Component({
  standalone: true,
  selector: 'app-vendor-services',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './vendor-services.component.html',
  styleUrls: ['./vendor-services.component.scss']
})
export class VendorServicesComponent {
  readonly services: VendorService[] = [
    {
      id: 'hardware-procurement',
      title: 'Hardware Procurement',
      description: 'Streamlined hardware purchasing with access to preferred pricing from leading manufacturers. We handle sourcing, negotiation, and delivery of IT equipment.',
      category: 'Procurement',
      image: 'assets/vendor/vendor-hardware-procurement.png',
      icon: 'shopping_cart'
    },
    {
      id: 'software-licensing',
      title: 'Software Licensing',
      description: 'Expert software licensing management and procurement. We help you navigate licensing agreements, optimize costs, and ensure compliance with vendor requirements.',
      category: 'Licensing',
      image: 'assets/vendor/vendor-software-licensing.png',
      icon: 'verified'
    },
    {
      id: 'vendor-management',
      title: 'Vendor Management',
      description: 'Comprehensive vendor relationship management. We coordinate with multiple vendors, manage contracts, and ensure timely delivery of products and services.',
      category: 'Management',
      image: 'assets/vendor/vendor-management.png',
      icon: 'business_center'
    },
    {
      id: 'technology-partnerships',
      title: 'Technology Partnerships',
      description: 'Access to exclusive pricing and support through our technology partnerships. We work with leading vendors to provide you with the best solutions and pricing.',
      category: 'Partnerships',
      image: 'assets/vendor/vendor-partnerships.png',
      icon: 'handshake'
    },
    {
      id: 'equipment-leasing',
      title: 'Equipment Leasing',
      description: 'Flexible equipment leasing options for hardware and technology. Preserve capital while accessing the latest technology with upgrade paths and flexible terms.',
      category: 'Leasing',
      image: 'assets/vendor/vendor-leasing.png',
      icon: 'account_balance'
    }
  ];
}

