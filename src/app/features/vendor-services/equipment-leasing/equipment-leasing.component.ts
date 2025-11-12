import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-equipment-leasing',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './equipment-leasing.component.html',
  styleUrls: ['./equipment-leasing.component.scss']
})
export class EquipmentLeasingComponent {
  readonly content = {
    title: 'Equipment Leasing',
    category: 'Leasing',
    image: 'assets/vendor/vendor-leasing.png',
    icon: 'account_balance',
    sections: [
      {
        title: 'Flexible Equipment Leasing Solutions',
        content: `Preserve capital while accessing the latest technology with our flexible equipment leasing options. Leasing allows you to upgrade equipment regularly, manage cash flow better, and avoid technology obsolescence.`
      },
      {
        title: 'Technology Refresh Programs',
        content: `Stay current with technology through structured refresh programs. Our leasing agreements include upgrade paths that allow you to replace equipment with newer models at predetermined intervals, ensuring you always have access to current technology.`
      },
      {
        title: 'Customizable Lease Terms',
        content: `Flexible lease terms tailored to your budget and needs. Choose from various lease structures including operating leases, capital leases, and lease-to-own options that align with your financial strategy.`
      },
      {
        title: 'End-of-Lease Options',
        content: `Multiple options at the end of your lease term. Return the equipment, purchase it at fair market value, extend the lease, or upgrade to newer equipment. We help you choose the option that makes the most sense for your business.`
      },
      {
        title: 'Tax & Accounting Benefits',
        content: `Leasing can provide tax and accounting advantages. Lease payments may be fully deductible as operating expenses, and leasing can help preserve lines of credit and improve cash flow management.`
      }
    ],
    features: [
      'Flexible lease terms',
      'Technology refresh programs',
      'Upgrade options',
      'End-of-lease flexibility',
      'Tax benefits',
      'Cash flow management',
      'Multiple lease structures',
      'Equipment maintenance included'
    ]
  };
}

