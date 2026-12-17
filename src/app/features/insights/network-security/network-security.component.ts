import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-network-security',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './network-security.component.html',
  styleUrls: ['./network-security.component.scss']
})
export class NetworkSecurityComponent {
  readonly content = {
    title: 'Essential Network Security for Small Businesses',
    category: 'Security',
    date: '2024-01-10',
    readTime: '7 min read',
    image: 'assets/insights/network-security.png',
    sections: [
      {
        title: 'The Security Reality for Small Businesses',
        content: `Small businesses are increasingly targeted by cybercriminals, with 43% of cyber attacks targeting small businesses. The average cost of a data breach for small businesses is $200,000, which can be devastating. However, with proper security measures, most attacks can be prevented.`
      },
      {
        title: 'Firewall Configuration',
        content: `Your firewall is your first line of defense. Configure it to block unnecessary ports, enable intrusion detection, and regularly update rules. Consider next-generation firewalls that provide application-level filtering and threat intelligence.`
      },
      {
        title: 'Network Segmentation',
        content: `Divide your network into separate segments to limit the spread of potential breaches. Guest networks should be completely isolated from business networks. Use VLANs to separate departments and restrict access based on job requirements.`
      },
      {
        title: 'Regular Security Audits',
        content: `Conduct monthly security audits to identify vulnerabilities. This includes checking for outdated software, reviewing access permissions, and testing backup systems. Document all findings and create action plans for improvements.`
      }
    ]
  };
}
