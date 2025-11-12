import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-smart-locks',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './smart-locks.component.html',
  styleUrls: ['./smart-locks.component.scss']
})
export class SmartLocksComponent {
  readonly content = {
    title: 'Smart Locks for Offices',
    category: 'Access Control',
    image: 'assets/security/security-smart-locks.png',
    icon: 'lock_open',
    sections: [
      {
        title: 'Modern Access Control',
        content: `Smart locks revolutionize office security by providing keyless entry, remote access management, and detailed access logs. Replace traditional keys with modern, secure access control systems that integrate seamlessly with your existing security infrastructure.`
      },
      {
        title: 'Keyless Entry Options',
        content: `Choose from multiple access methods including PIN codes, smartphone apps, key cards, or biometric authentication. Smart locks offer flexibility to accommodate different user preferences and security requirements. Temporary access codes can be issued for visitors or contractors.`
      },
      {
        title: 'Remote Management',
        content: `Manage access permissions from anywhere using a mobile app or web portal. Grant or revoke access instantly, view access logs in real-time, and receive notifications for door activity. Perfect for managing multiple locations or remote teams.`
      },
      {
        title: 'Integration & Automation',
        content: `Smart locks integrate with other smart office systems including security cameras, alarm systems, and building management systems. Create automated workflows such as unlocking doors during business hours or integrating with employee badge systems.`
      },
      {
        title: 'Enhanced Security Features',
        content: `Advanced security features include tamper detection, forced entry alerts, and automatic lockout after failed attempts. Access logs provide detailed audit trails for compliance and security monitoring. Some models include built-in cameras for additional security.`
      }
    ],
    features: [
      'Keyless entry options',
      'Remote access management',
      'Mobile app control',
      'Access logs and audit trails',
      'Temporary access codes',
      'Integration capabilities',
      'Tamper detection',
      'Multiple access methods'
    ]
  };
}

