import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-hardware-procurement',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './hardware-procurement.component.html',
  styleUrls: ['./hardware-procurement.component.scss']
})
export class HardwareProcurementComponent {
  readonly content = {
    title: 'Hardware Procurement',
    category: 'Procurement',
    image: 'assets/vendor/vendor-hardware-procurement.png',
    icon: 'shopping_cart',
    sections: [
      {
        title: 'Streamlined Hardware Purchasing',
        content: `Simplify your hardware purchasing process with our procurement services. We handle sourcing, vendor negotiations, and delivery coordination, saving you time and ensuring you get the right equipment at competitive prices.`
      },
      {
        title: 'Preferred Pricing & Discounts',
        content: `Access to preferred pricing from leading hardware manufacturers through our vendor relationships. We leverage our purchasing volume to secure better pricing and pass those savings on to you.`
      },
      {
        title: 'Expert Product Selection',
        content: `Get expert guidance on hardware selection that matches your needs and budget. We help you choose the right equipment from laptops and desktops to servers, networking gear, and peripherals.`
      },
      {
        title: 'Vendor Coordination & Delivery',
        content: `We coordinate with multiple vendors to ensure timely delivery and proper configuration of your hardware. From order placement to delivery and setup, we manage the entire procurement process.`
      },
      {
        title: 'Warranty & Support Management',
        content: `Comprehensive warranty and support management for all purchased hardware. We track warranties, handle RMA processes, and coordinate with vendors for repairs and replacements.`
      }
    ],
    features: [
      'Preferred pricing access',
      'Expert product selection',
      'Vendor coordination',
      'Delivery management',
      'Warranty tracking',
      'Support coordination',
      'Volume discounts',
      'Multi-vendor sourcing'
    ]
  };
}

