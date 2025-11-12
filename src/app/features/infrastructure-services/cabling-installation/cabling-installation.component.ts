import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-cabling-installation',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './cabling-installation.component.html',
  styleUrls: ['./cabling-installation.component.scss']
})
export class CablingInstallationComponent {
  readonly content = {
    title: 'Cabling & Installation',
    category: 'Installation',
    image: 'assets/infrastructure/infrastructure-cabling.png',
    icon: 'cable',
    sections: [
      {
        title: 'Professional Structured Cabling',
        content: `Expert installation of structured cabling systems that form the backbone of your network infrastructure. We install Cat6, Cat6A, and fiber optic cabling following industry standards and best practices for optimal performance and reliability.`
      },
      {
        title: 'Standards-Compliant Installations',
        content: `All installations meet or exceed TIA/EIA standards and local building codes. Proper cable management, labeling, and documentation ensure your cabling infrastructure is professional, maintainable, and ready for future expansion.`
      },
      {
        title: 'Cable Management & Organization',
        content: `Clean, organized cable installations that improve airflow, simplify troubleshooting, and make future changes easier. We use proper cable management systems including raceways, cable trays, and patch panels for a professional finish.`
      },
      {
        title: 'Low-Voltage Installations',
        content: `Comprehensive low-voltage installation services including security cameras, access control systems, intercoms, and audio/video cabling. We handle all aspects of low-voltage infrastructure for complete building integration.`
      },
      {
        title: 'Testing & Certification',
        content: `Thorough testing and certification of all cable runs to ensure they meet performance specifications. We provide detailed test reports and documentation for warranty purposes and future reference.`
      }
    ],
    features: [
      'Structured cabling systems',
      'Cat6 and fiber optic',
      'Standards compliance',
      'Cable management',
      'Low-voltage installations',
      'Testing and certification',
      'Professional documentation',
      'Future-proof design'
    ]
  };
}

