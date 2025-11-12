import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

interface SecurityService {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  icon: string;
}

@Component({
  standalone: true,
  selector: 'app-security-services',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './security-services.component.html',
  styleUrls: ['./security-services.component.scss']
})
export class SecurityServicesComponent {
  readonly services: SecurityService[] = [
    {
      id: 'disaster-recovery',
      title: 'Disaster Recovery',
      description: 'Comprehensive backup and recovery solutions to protect your business from data loss and ensure business continuity.',
      category: 'Data Protection',
      image: 'assets/security/security-disaster-recovery.png',
      icon: 'backup'
    },
    {
      id: 'lock-n-charge',
      title: 'Lock n Charge Carts',
      description: 'Secure mobile storage solutions for laptops, tablets, and other hardware. Keep your devices safe, charged, and organized.',
      category: 'Hardware Security',
      image: 'assets/security/security-lock-n-charge.png',
      icon: 'lock'
    },
    {
      id: 'bitdefender',
      title: 'Bitdefender Partner',
      description: 'Enterprise-grade cybersecurity solutions. As a Bitdefender partner, we provide advanced threat protection and security management.',
      category: 'Cybersecurity',
      image: 'assets/security/security-bitdefender.png',
      icon: 'security'
    },
    {
      id: 'smart-locks',
      title: 'Smart Locks for Offices',
      description: 'Modern access control systems with keyless entry, remote management, and integration with your existing security infrastructure.',
      category: 'Access Control',
      image: 'assets/security/security-smart-locks.png',
      icon: 'lock_open'
    }
  ];
}

