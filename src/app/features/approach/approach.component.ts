import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { SeoService } from '../../services/seo.service';

interface DiagnosticCard {
  title: string;
  description: string;
  icon: string;
}

interface LadderStep {
  step: number;
  title: string;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  standalone: true,
  selector: 'app-approach',
  imports: [CommonModule, RouterModule, MatIconModule],
  templateUrl: './approach.component.html',
  styleUrls: ['./approach.component.scss']
})
export class ApproachComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setStructuredData({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: this.faq.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }

  readonly diagnosticProblems: DiagnosticCard[] = [
    { title: 'System ownership gaps', description: 'Who owns what, what\'s undocumented, and what breaks when one vendor changes something.', icon: 'account_tree' },
    { title: 'Workflow bottlenecks', description: 'Where the tech creates manual steps, delays, or reporting blind spots.', icon: 'hourglass_empty' },
    { title: 'Integration drift', description: 'POS/payment + apps + devices + network rules that stop behaving as one system.', icon: 'integration_instructions' },
    { title: 'Lifecycle risk', description: 'Aging devices, unmanaged updates, renewal chaos, "surprise replacements."', icon: 'update' },
    { title: 'Security inconsistency', description: 'Policies that aren\'t enforced across devices, locations, or users.', icon: 'security' },
    { title: 'Visibility and recovery', description: 'Backups, monitoring, and what actually happens when something fails.', icon: 'visibility' }
  ];

  readonly ladderSteps: LadderStep[] = [
    { step: 1, title: 'Operational Clarity Call (free, 20 minutes)', description: 'A short diagnostic conversation to identify where friction is coming from and whether a full review makes sense.' },
    { step: 2, title: 'Operational Infrastructure Review (paid diagnostic deliverable)', description: 'A structured review of your environment with a written summary and prioritized plan. See scope and pricing below.' },
    { step: 3, title: 'Optimization & Deployment (project)', description: 'We implement fixes and improvements in phases—without disrupting operations.' },
    { step: 4, title: 'Lifecycle Management & Support (monthly)', description: 'Ongoing monitoring, maintenance, vendor coordination, and proactive planning.' }
  ];

  readonly reviewDeliverables: string[] = [
    'Environment snapshot (network / systems / devices / vendors)',
    'Workflow + dependency map (what relies on what)',
    'Risk and continuity assessment (failure points + recovery readiness)',
    'Prioritized recommendations (quick wins vs. structural fixes)',
    '30–90 day execution plan + lifecycle considerations'
  ];

  readonly faq: FaqItem[] = [
    { question: 'Do you replace our IT provider?', answer: 'Not automatically. We can complement an existing team or vendor, or take ownership if that\'s what you need. Part of the work is clarifying who does what.' },
    { question: 'Do you sell hardware?', answer: 'We\'re vendor-neutral. We can recommend and procure if you request it, but the focus is on infrastructure outcomes, not reselling.' },
    { question: 'Will you work with our existing vendors?', answer: 'Yes. Part of the work is clarifying vendor boundaries and ownership so handoffs and accountability are clear.' },
    { question: 'What if we only need one fix?', answer: 'That\'s fine. We\'ll tell you if a full review is overkill and handle a targeted project instead.' },
    { question: 'What do we get from the Operational Infrastructure Review?', answer: 'A written deliverable: environment snapshot, risk points, prioritized recommendations, and a 30–90 day execution plan. You keep it regardless of what you do next.' },
    { question: 'How long does the review take?', answer: 'Typically 5–10 business days, depending on scope and number of locations.' },
    { question: 'How do you handle security and sensitive data?', answer: 'We follow least-privilege access, document what we touch, and avoid collecting unnecessary data. We can discuss NDAs and data handling up front.' },
    { question: 'Do you support multi-site operations?', answer: 'Yes. Multi-site standardization is a common source of hidden inefficiency—we diagnose across locations and clarify ownership.' },
    { question: 'What happens after the review?', answer: 'You can execute with us (optimization and lifecycle management) or take the plan to your preferred vendor. You keep the deliverable either way.' },
    { question: 'Are you NYC-only?', answer: 'NYC is our core service area and we\'re on-site capable here. Remote support may be possible depending on scope—we can discuss during the Clarity Call.' }
  ];
}
