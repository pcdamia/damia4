import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-lock-n-charge',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './lock-n-charge.component.html',
  styleUrls: ['./lock-n-charge.component.scss']
})
export class LockNChargeComponent {
  readonly content = {
    title: 'Lock n Charge Carts',
    category: 'Hardware Security',
    image: 'assets/security/security-lock-n-charge.png',
    icon: 'lock',
    sections: [
      {
        title: 'Secure Mobile Device Storage',
        content: `Lock n Charge carts provide a secure, organized solution for storing and charging laptops, tablets, and other mobile devices. Perfect for schools, offices, and shared workspaces, these carts keep your valuable hardware safe while ensuring devices are always charged and ready to use.`
      },
      {
        title: 'Built-in Charging Solutions',
        content: `Each cart features integrated charging systems that automatically charge devices when stored. With smart charging technology, devices are protected from overcharging and battery damage. Multiple charging configurations are available to accommodate different device types and quantities.`
      },
      {
        title: 'Durable & Mobile Design',
        content: `Constructed from heavy-duty materials, Lock n Charge carts are built to withstand daily use in demanding environments. Smooth-rolling casters and ergonomic handles make it easy to move carts between classrooms or offices. Lockable compartments ensure devices remain secure when not in use.`
      },
      {
        title: 'Flexible Configurations',
        content: `We offer carts in various sizes and configurations to meet your specific needs. Whether you need to store 10 laptops or 40 tablets, we can provide a solution that fits your space and device requirements. Custom configurations are available for unique organizational needs.`
      },
      {
        title: 'Perfect for Schools & Offices',
        content: `Lock n Charge carts are ideal for educational institutions managing device fleets, businesses with shared workstations, or any organization that needs secure, organized device storage. Reduce device loss, ensure devices are charged, and maintain organization with these professional-grade solutions.`
      }
    ],
    features: [
      'Secure locking mechanisms',
      'Built-in charging systems',
      'Mobile and portable design',
      'Multiple size configurations',
      'Durable construction',
      'Cable management systems',
      'Ventilation for device safety',
      'Easy device access'
    ]
  };
}

