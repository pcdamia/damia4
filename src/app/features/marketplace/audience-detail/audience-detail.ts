import { Component, signal, computed } from '@angular/core';
import { DamiaButtonComponent } from '../../../shared/components/damia-button/damia-button.component';
import { AUDIENCE_DATA } from '../marketplace.data';

@Component({
  selector: 'app-audience-detail',
  standalone: true,
  imports: [DamiaButtonComponent],
  templateUrl: './audience-detail.html',
  styleUrl: './audience-detail.scss',
})
export class AudienceDetail {
  readonly members = AUDIENCE_DATA;
  readonly selectedId = signal(AUDIENCE_DATA[0].id);
  readonly active = computed(() => this.members.find((m) => m.id === this.selectedId())!);

  select(id: string): void {
    this.selectedId.set(id);
  }
}
