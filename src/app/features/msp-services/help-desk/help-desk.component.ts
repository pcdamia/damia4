import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-help-desk',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './help-desk.component.html',
  styleUrls: ['./help-desk.component.scss']
})
export class HelpDeskComponent {
  readonly content = {
    title: 'Help Desk Support',
    category: 'Support',
    image: 'assets/msp/msp-help-desk.png',
    icon: 'support_agent',
    sections: [
      {
        title: '24/7 Technical Support',
        content: `Round-the-clock technical support for your team. Our help desk provides fast response times and expert assistance whenever you need it, ensuring minimal disruption to your business operations.`
      },
      {
        title: 'Multiple Support Channels',
        content: `Access support through phone, email, chat, or our ticketing system. Choose the method that works best for you, and our team will respond promptly to resolve your issues efficiently.`
      },
      {
        title: 'Remote Assistance',
        content: `Quick problem resolution through secure remote access. Our technicians can diagnose and fix issues remotely, reducing downtime and eliminating the need for on-site visits for most problems.`
      },
      {
        title: 'Ticket Management',
        content: `Organized ticket tracking and management system. Every request is logged, prioritized, and tracked to ensure nothing falls through the cracks. Get real-time updates on ticket status and resolution progress.`
      },
      {
        title: 'Knowledge Base & Self-Service',
        content: `Empower your team with a comprehensive knowledge base. Common issues and solutions are documented, allowing users to resolve problems independently while reducing support ticket volume.`
      }
    ],
    features: [
      '24/7 availability',
      'Fast response times',
      'Multiple support channels',
      'Remote assistance',
      'Ticket tracking',
      'Knowledge base',
      'Priority support tiers',
      'SLA guarantees'
    ]
  };
}

