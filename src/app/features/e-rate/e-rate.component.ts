import { Component, OnInit, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../services/seo.service';

interface FaqItem {
  question: string;
  answer: string;
}

interface Step {
  title: string;
  description: string;
  byUs: boolean;
}

@Component({
  standalone: true,
  selector: 'app-e-rate',
  imports: [RouterModule],
  templateUrl: './e-rate.component.html',
  styleUrls: ['./e-rate.component.scss']
})
export class ERateComponent implements OnInit {
  private readonly seo = inject(SeoService);

  readonly category1 = ['Fiber & broadband', 'Internet access', 'Data transmission', 'WAN circuits'];
  readonly category2 = ['Network switches', 'Routers & firewalls', 'Wireless access points', 'Structured cabling', 'Racks & cabinets', 'Managed Wi-Fi'];

  readonly steps: Step[] = [
    { title: 'Scope your needs', description: 'Site walk, wireless survey and an eligible-equipment list.', byUs: true },
    { title: 'File Form 470 → 471', description: 'Competitive bidding, then your funding request.', byUs: false },
    { title: 'Funding approved', description: 'USAC issues your commitment letter.', byUs: false },
    { title: 'We install & invoice', description: 'Hardware, cabling, config and documentation.', byUs: true }
  ];

  readonly faq: FaqItem[] = [
    { question: 'What is E-Rate?', answer: 'E-Rate is the federal program, administered by USAC, that discounts the internet connectivity and internal network equipment schools and libraries need.' },
    { question: 'How much does E-Rate cover?', answer: 'Eligible services are discounted by 20–90%. The rate depends on your district\'s poverty level and urban or rural status.' },
    { question: 'What is Category 2 equipment?', answer: 'Category 2 covers the equipment that moves data inside a building: network switches, routers and firewalls, wireless access points, structured cabling, racks and cabinets, and managed Wi-Fi. Each school has a five-year Category 2 budget.' },
    { question: 'Does Damia Technologies handle the E-Rate paperwork?', answer: 'We handle the eligibility check, the paperwork and the installation, so your network gets built and your budget stays intact.' },
    { question: 'How do I find out if my school qualifies?', answer: 'Book a call. It costs nothing to find out what you qualify for and what to ask for.' }
  ];

  ngOnInit(): void {
    this.seo.setStructuredData({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: this.faq.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer }
      }))
    });
  }
}
