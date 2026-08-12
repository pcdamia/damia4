import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-disaster-recovery-testing',
  templateUrl: './disaster-recovery-testing.component.html',
  styleUrls: ['./disaster-recovery-testing.component.scss']
})
export class DisasterRecoveryTestingComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Disaster Recovery Testing | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Ensure business continuity with our disaster recovery testing services.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'disaster recovery, testing, continuity' },
      { property: 'og:title', content: 'Disaster Recovery Testing | Damia Technologies' },
      { property: 'og:description', content: 'Ensure business continuity with our disaster recovery testing services.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/disaster-recovery-testing.png' }
    ]);
  }
}
