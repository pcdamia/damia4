import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-technology-partnerships',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './technology-partnerships.component.html',
  styleUrls: ['./technology-partnerships.component.scss']
})
export class TechnologyPartnershipsComponent {
  readonly content = {
    title: 'Technology Partnerships',
    category: 'Partnerships',
    image: 'assets/vendor/vendor-partnerships.png',
    icon: 'handshake',
    sections: [
      {
        title: 'Exclusive Pricing & Support',
        content: `Access exclusive pricing and enhanced support through our technology partnerships with leading vendors. As authorized partners, we provide you with better pricing, priority support, and access to the latest technologies.`
      },
      {
        title: 'Authorized Partner Benefits',
        content: `Leverage our authorized partner status with major technology vendors including Microsoft, Google, Cisco, Dell, HP, and more. These partnerships provide you with preferred pricing, technical resources, and priority support channels.`
      },
      {
        title: 'Early Access to New Technologies',
        content: `Get early access to new products and technologies through our vendor partnerships. Be among the first to evaluate and deploy cutting-edge solutions that can give your business a competitive advantage.`
      },
      {
        title: 'Enhanced Support & Training',
        content: `Access to vendor-provided training, certifications, and technical resources. Our partnerships enable us to provide enhanced support, specialized training, and expert guidance on vendor-specific technologies.`
      },
      {
        title: 'Strategic Technology Guidance',
        content: `Strategic guidance on technology selection based on our deep vendor relationships. We understand vendor roadmaps, product lifecycles, and integration capabilities to help you make informed technology decisions.`
      }
    ],
    features: [
      'Exclusive pricing',
      'Priority support',
      'Early product access',
      'Vendor training',
      'Technical resources',
      'Strategic guidance',
      'Authorized partner status',
      'Enhanced support channels'
    ]
  };
}

