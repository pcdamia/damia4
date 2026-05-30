import { Component, signal, computed } from '@angular/core';
import { DamiaButtonComponent } from '../../../shared/components/damia-button/damia-button.component';
import { SOLUTION_DATA } from '../marketplace.data';

@Component({
  selector: 'app-solution-detail',
  standalone: true,
  imports: [DamiaButtonComponent],
  templateUrl: './solution-detail.html',
  styleUrl: './solution-detail.scss',
})
export class SolutionDetail {
  readonly members = SOLUTION_DATA;
  readonly selectedId = signal(SOLUTION_DATA[0].id);
  readonly active = computed(() => this.members.find((m) => m.id === this.selectedId())!);

  select(id: string): void {
    this.selectedId.set(id);
  }
}
