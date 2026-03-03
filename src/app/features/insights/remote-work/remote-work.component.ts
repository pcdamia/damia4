import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-remote-work',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './remote-work.component.html',
  styleUrls: ['./remote-work.component.scss']
})
export class RemoteWorkComponent {
  readonly content = {
    title: 'Building a Secure Remote Work Infrastructure',
    category: 'Remote Work',
    date: '2023-12-28',
    readTime: '8 min read',
    image: 'assets/insights/remote-work.png',
    sections: [
      {
        title: 'The Remote Work Challenge',
        content: `Supporting remote work requires more than just providing laptops. You need secure access to company resources, reliable communication tools, and proper security measures. The goal is to make remote work as productive and secure as working in the office.`
      },
      {
        title: 'Essential Remote Work Tools',
        content: `Invest in reliable VPN solutions for secure access, cloud-based collaboration platforms, video conferencing tools, and remote desktop capabilities. Choose tools that integrate well together and provide a seamless user experience.`
      },
      {
        title: 'Security Best Practices',
        content: `Implement multi-factor authentication (MFA) for all remote access, use endpoint protection software, enforce strong password policies, and provide regular security training. Consider zero-trust network architecture where users must verify identity for every access request.`
      },
      {
        title: 'Network and Connectivity',
        content: `Ensure employees have reliable internet connections. Consider providing mobile hotspots or internet stipends. Implement quality of service (QoS) policies to prioritize business-critical applications. Test remote access regularly to ensure it works when needed.`
      },
      {
        title: 'Support and Training',
        content: `Remote workers need different support than office workers. Provide clear documentation, offer remote IT support, and train employees on security best practices. Create a culture where remote workers feel connected and supported.`
      }
    ]
  };
}

