import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface TermsSection {
  id: string;
  title: string;
  content: string;
  open: boolean;
}

@Component({
  standalone: true,
  selector: 'app-terms',
  imports: [CommonModule, RouterModule],
  templateUrl: './terms.component.html',
  styleUrls: ['./terms.component.scss']
})
export class TermsComponent {
  sections: TermsSection[] = [
    {
      id: '01',
      title: 'Acceptance of Terms',
      content: 'By accessing this website, you agree to be bound by these Terms and Conditions. If you do not agree, please discontinue use.',
      open: true
    },
    {
      id: '02',
      title: 'Website Purpose',
      content: 'This website provides general informational content regarding Damia Technologies and its services. Content is provided for informational purposes only and does not constitute professional, technical, or legal advice.',
      open: false
    },
    {
      id: '03',
      title: 'No Service Agreement',
      content: 'Submitting a contact request or scheduling a consultation does not create a contractual relationship. Services are provided only pursuant to a separate written agreement.',
      open: false
    },
    {
      id: '04',
      title: 'Intellectual Property',
      content: 'All content on this website, including text, graphics, layout, branding, and design elements, is the property of Damia Technologies and may not be copied or reproduced without written permission.',
      open: false
    },
    {
      id: '05',
      title: 'Limitation of Liability',
      content: 'To the fullest extent permitted by law, Damia Technologies shall not be liable for any damages arising from use of this website, inability to access this website, or reliance on website content.',
      open: false
    },
    {
      id: '06',
      title: 'Third-Party Services',
      content: 'This website may integrate third-party services, including Google Analytics and scheduling platforms. Damia Technologies is not responsible for the content or privacy practices of third-party services.',
      open: false
    },
    {
      id: '07',
      title: 'Website Availability',
      content: 'We do not guarantee uninterrupted or error-free operation of the website.',
      open: false
    },
    {
      id: '08',
      title: 'Governing Law',
      content: 'These Terms are governed by the laws of the State of New York.',
      open: false
    }
  ];

  refundOpen = false;
  contactOpen = false;
}
