import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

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

interface CaseStudy {
  context: string;
  findings: string;
  change: string;
  outcome: string;
  timeframe: string;
  scope: string;
}

interface FeaturedInsight {
  title: string;
  slug: string;
}

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  readonly diagnosticProblems: DiagnosticCard[] = [
    { title: 'System ownership gaps', description: 'Who owns what, what\'s undocumented, and what breaks when one vendor changes something.', icon: 'account_tree' },
    { title: 'Workflow bottlenecks', description: 'Where the tech creates manual steps, delays, or reporting blind spots.', icon: 'hourglass_empty' },
    { title: 'Integration drift', description: 'POS/payment + apps + devices + network rules that stop behaving as one system.', icon: 'integration_instructions' },
    { title: 'Lifecycle risk', description: 'Aging devices, unmanaged updates, renewal chaos, "surprise replacements."', icon: 'update' },
    { title: 'Security inconsistency', description: 'Policies that aren\'t enforced across devices, locations, or users.', icon: 'security' },
    { title: 'Visibility and recovery', description: 'Backups, monitoring, and what actually happens when something fails.', icon: 'visibility' }
  ];

  readonly symptoms: string[] = [
    'Slower workflows and "workarounds"',
    'Unplanned downtime and support churn',
    'Vendor overlap and unclear ownership',
    'Security gaps created by inconsistency',
    'No lifecycle plan (everything is reactive)'
  ];

  readonly ladderSteps: LadderStep[] = [
    { step: 1, title: 'Operational Clarity Call (free, 20 minutes)', description: 'A short diagnostic conversation to identify where friction is coming from and whether a full review makes sense.' },
    { step: 2, title: 'Operational Infrastructure Review (paid diagnostic deliverable)', description: 'A structured review of your environment with a written summary and prioritized plan.' },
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

  readonly caseStudies: CaseStudy[] = [
    { context: 'Single-site restaurant with recurring POS outages during peak hours', findings: 'Network segmentation + vendor handoff gap', change: 'Stabilized transaction flow + monitoring', outcome: 'Reduced outages; improved response time', timeframe: '3 weeks', scope: 'Network + workflow integration' },
    { context: 'Multi-site school district with device and access inconsistency', findings: 'Mixed provisioning and no single ownership', change: 'Standardized imaging and documented handoffs', outcome: 'Fewer "who supports this?" incidents', timeframe: '6 weeks', scope: 'Device lifecycle + documentation' }
  ];

  readonly credibility: string[] = [
    'NYC-based, on-site capable',
    'Documented environments (you can hand it to another vendor)',
    'Vendor-neutral (we can work with what you already use)'
  ];

  readonly featuredInsights: FeaturedInsight[] = [
    { title: 'Vendor fragmentation: why nobody owns the failure', slug: 'it-vendor-management' },
    { title: 'Lifecycle planning: the silent budget killer', slug: 'budget-planning' },
    { title: 'Downtime math: small outages, big cost', slug: 'disaster-recovery-testing' }
  ];
}
