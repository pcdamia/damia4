import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-cloud-backup-solutions',
  templateUrl: './cloud-backup-solutions.component.html',
  styleUrls: ['./cloud-backup-solutions.component.scss']
})
export class CloudBackupSolutionsComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Cloud Backup Solutions | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Discover reliable cloud backup solutions to protect your data and ensure business continuity.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'cloud backup, data protection, disaster recovery' },
      { property: 'og:title', content: 'Cloud Backup Solutions | Damia Technologies' },
      { property: 'og:description', content: 'Discover reliable cloud backup solutions to protect your data and ensure business continuity.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/cloud-backup-solutions.png' }
    ]);
  }
}
