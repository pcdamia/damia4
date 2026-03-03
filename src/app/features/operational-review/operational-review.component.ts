import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  standalone: true,
  selector: 'app-operational-review',
  imports: [CommonModule, RouterModule, MatIconModule],
  templateUrl: './operational-review.component.html',
  styleUrls: ['./operational-review.component.scss']
})
export class OperationalReviewComponent {
  readonly deliverables: string[] = [
    'Environment snapshot (network / systems / devices / vendors)',
    'Workflow + dependency map (what relies on what)',
    'Risk and continuity assessment (failure points + recovery readiness)',
    'Prioritized recommendations (quick wins vs. structural fixes)',
    '30–90 day execution plan + lifecycle considerations'
  ];

  readonly nextSteps: { title: string; description: string }[] = [
    { title: 'Execute with us', description: 'We implement fixes in phases and can provide ongoing lifecycle management and support.' },
    { title: 'Take the plan elsewhere', description: 'You keep the deliverable and can use it with your preferred vendor or internal team.' }
  ];
}
