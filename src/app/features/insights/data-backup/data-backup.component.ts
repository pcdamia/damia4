import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-data-backup',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './data-backup.component.html',
  styleUrls: ['./data-backup.component.scss']
})
export class DataBackupComponent {
  readonly content = {
    title: 'Data Backup Strategies That Actually Work',
    category: 'Data Protection',
    date: '2023-12-25',
    readTime: '4 min read',
    image: 'assets/insights/budget-planning.png',
    sections: [
      {
        title: 'The 3-2-1 Backup Rule',
        content: `The gold standard for data backup: maintain 3 copies of your data, store them on 2 different media types, and keep 1 copy offsite. This strategy ensures that even if one backup fails or your location is compromised, you still have recoverable data.`
      },
      {
        title: 'Automated Backup Solutions',
        content: `Manual backups are unreliable. Implement automated backup systems that run on a schedule without human intervention. Test your backups regularly to ensure they're working correctly. Automated solutions reduce the risk of human error and ensure consistency.`
      },
      {
        title: 'Cloud vs. Local Backups',
        content: `Use both cloud and local backups for maximum protection. Local backups provide fast recovery, while cloud backups protect against physical disasters. Cloud backups also offer versioning, allowing you to recover files from specific points in time.`
      },
      {
        title: 'Backup Testing and Recovery',
        content: `A backup is only as good as your ability to restore from it. Regularly test your backup restoration process. Document your recovery procedures and ensure your team knows how to execute them. Practice disaster recovery scenarios.`
      },
      {
        title: 'What to Backup',
        content: `Prioritize critical business data: customer information, financial records, intellectual property, and configuration files. Don't forget to backup application settings and system configurations. Consider backing up entire systems for faster recovery.`
      }
    ]
  };
}

