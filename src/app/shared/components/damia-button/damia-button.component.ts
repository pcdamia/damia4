import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-damia-button',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <ng-template #inner>
      <svg class="btn-svg" preserveAspectRatio="none">
        <rect class="r-base" x="0" y="0" width="100%" height="100%" rx="1" pathLength="100"/>
      </svg>
      <span><ng-content></ng-content></span>
    </ng-template>

    @if (href) {
      <a class="btn" [routerLink]="href">
        <ng-container [ngTemplateOutlet]="inner"></ng-container>
      </a>
    } @else {
      <button class="btn" [type]="type">
        <ng-container [ngTemplateOutlet]="inner"></ng-container>
      </button>
    }
  `,
  styles: [`
    :host { display: inline-flex; }
    button.btn {
      border: none;
      background: transparent;
      padding: 15px 30px;
    }
  `]
})
export class DamiaButtonComponent {
  @Input() href?: string | any[];
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
}
