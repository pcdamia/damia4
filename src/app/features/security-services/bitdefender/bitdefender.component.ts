import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-bitdefender',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './bitdefender.component.html',
  styleUrls: ['./bitdefender.component.scss']
})
export class BitdefenderComponent {
  readonly content = {
    title: 'Bitdefender Partner',
    category: 'Cybersecurity',
    image: 'assets/security/security-bitdefender.png',
    icon: 'security',
    sections: [
      {
        title: 'Enterprise-Grade Cybersecurity',
        content: `As an authorized Bitdefender partner, we provide enterprise-grade cybersecurity solutions that protect your organization from advanced threats. Bitdefender is recognized as a leader in endpoint security, offering comprehensive protection against malware, ransomware, and other cyber threats.`
      },
      {
        title: 'Advanced Threat Protection',
        content: `Bitdefender's multi-layered security approach combines machine learning, behavioral analysis, and cloud-based threat intelligence to detect and block threats before they can impact your systems. Our solutions protect endpoints, servers, email, and network infrastructure from sophisticated attacks.`
      },
      {
        title: 'Centralized Management',
        content: `Manage your entire security infrastructure from a single, intuitive console. Bitdefender GravityZone provides centralized visibility and control over all your endpoints, making it easy to deploy policies, monitor threats, and respond to incidents across your organization.`
      },
      {
        title: 'Minimal Performance Impact',
        content: `Unlike many security solutions that slow down systems, Bitdefender is engineered for performance. Advanced optimization technologies ensure your systems run smoothly while maintaining comprehensive protection. You get enterprise-grade security without sacrificing productivity.`
      },
      {
        title: 'Compliance & Reporting',
        content: `Bitdefender solutions help you meet compliance requirements with detailed reporting and audit trails. Generate compliance reports for regulations like HIPAA, PCI-DSS, and GDPR. Automated reporting keeps stakeholders informed about your security posture.`
      }
    ],
    features: [
      'Advanced threat detection',
      'Endpoint protection',
      'Email security',
      'Network security',
      'Centralized management',
      'Real-time threat intelligence',
      'Compliance reporting',
      '24/7 support'
    ]
  };
}

