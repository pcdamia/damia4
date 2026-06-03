import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-privacy',
  imports: [CommonModule, RouterModule],
  templateUrl: './privacy.component.html',
  styleUrls: ['./privacy.component.scss']
})
export class PrivacyComponent {
  sections = [
    {
      id: '01',
      title: 'Overview',
      content: 'Damia Technologies designs, deploys, and manages operational technology infrastructure for organizations that depend on efficiency and continuity. This website is informational and designed to provide information about our services, allow visitors to request contact, and enable scheduling of a consultation.'
    },
    {
      id: '02',
      title: 'Information We Collect',
      content: 'We limit collection to what is necessary. This includes information you voluntarily provide (name, email, phone) and automatically collected technical data (IP address, browser type) used for performance monitoring and security.'
    },
    {
      id: '03',
      title: 'Use of Google Analytics',
      content: 'We use Google Analytics to understand website usage in aggregate. Google Analytics may use cookies and similar technologies to collect anonymized usage data.'
    },
    {
      id: '04',
      title: 'Scheduling Tools',
      content: 'If you schedule a consultation, information submitted through the scheduling system is processed by our scheduling provider. We access submitted information solely to coordinate the consultation.'
    },
    {
      id: '05',
      title: 'Legal Basis for Processing',
      content: 'Our legal bases for processing include legitimate interest (operating our website), consent (analytics cookies), and pre-contractual necessity (responding to consultation requests).'
    },
    {
      id: '06',
      title: 'Data Retention',
      content: 'We retain submitted contact information only as long as necessary to respond to inquiries, conduct business communications, and comply with legal obligations.'
    },
    {
      id: '07',
      title: 'Your Rights',
      content: 'Depending on your jurisdiction, you may have the right to access, correct, delete, or restrict processing of your personal information. We do not sell personal information.'
    },
    {
      id: '08',
      title: 'Data Security',
      content: 'We implement reasonable technical safeguards, including HTTPS encryption and secure hosting practices, to protect your information.'
    }
  ];
}
