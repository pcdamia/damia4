import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-zero-trust-security',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './zero-trust-security.component.html',
  styleUrls: ['./zero-trust-security.component.scss']
})
export class ZeroTrustSecurityComponent {
  readonly content = {
    title: 'Implementing Zero Trust Security Architecture',
    category: 'Security',
    date: '2025-03-05',
    readTime: '8 min read',
    image: 'assets/insights/network-security.png',
    sections: [
      {
        title: 'What is Zero Trust?',
        content: `Zero Trust is a security model based on the principle of "never trust, always verify." Unlike traditional security that assumes everything inside the network is safe, Zero Trust requires verification for every access request, regardless of location. This approach significantly reduces the attack surface and limits potential damage from breaches.`
      },
      {
        title: 'Core Principles',
        content: `Zero Trust architecture is built on three core principles: verify explicitly (authenticate and authorize based on all available data points), use least privilege access (limit user access with Just-In-Time and Just-Enough-Access), and assume breach (minimize blast radius and segment access).`
      },
      {
        title: 'Implementation Steps',
        content: `Start by identifying your protect surface—the critical data, assets, applications, and services. Map transaction flows to understand how data moves. Build a Zero Trust architecture around these flows. Create policies based on the principle of least privilege. Monitor and maintain the system continuously.`
      },
      {
        title: 'Benefits for Small Organizations',
        content: `Zero Trust provides better security posture, improved compliance, reduced risk of data breaches, and better visibility into network traffic. For small businesses and schools, it offers enterprise-grade security without enterprise-level complexity when implemented correctly.`
      }
    ]
  };
}

