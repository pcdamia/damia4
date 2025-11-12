import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-backup-solutions',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './backup-solutions.component.html',
  styleUrls: ['./backup-solutions.component.scss']
})
export class BackupSolutionsComponent {
  readonly content = {
    title: 'Backup Solutions',
    category: 'Data Protection',
    image: 'assets/msp/msp-backup-solutions.png',
    icon: 'backup',
    sections: [
      {
        title: 'Automated Backup Systems',
        content: `Set-and-forget backup solutions that protect your critical data automatically. Our systems perform regular backups throughout the day, ensuring minimal data loss in the event of hardware failure, cyberattacks, or human error.`
      },
      {
        title: 'Multi-Location Backup Strategy',
        content: `Redundant backups stored in multiple locations including local storage, cloud environments, and off-site facilities. This multi-location strategy ensures your data is protected even if one backup location is compromised.`
      },
      {
        title: 'Point-in-Time Recovery',
        content: `Recover your data to any point in time with granular restore capabilities. Whether you need to restore a single file, a folder, or an entire system, our backup solutions provide flexible recovery options.`
      },
      {
        title: 'Disaster Recovery Planning',
        content: `Comprehensive disaster recovery plans tailored to your business needs. We establish Recovery Time Objectives (RTO) and Recovery Point Objectives (RPO) to ensure your business can recover quickly from any disaster scenario.`
      },
      {
        title: 'Regular Testing & Validation',
        content: `Regular testing of backup and recovery procedures to ensure they work when you need them most. We perform full system restores, partial data recovery, and disaster scenario simulations to validate your recovery capabilities.`
      }
    ],
    features: [
      'Automated daily backups',
      'Cloud and local storage',
      'Point-in-time recovery',
      'Regular testing',
      'Encrypted backups',
      'Disaster recovery planning',
      '24/7 monitoring',
      'Quick recovery times'
    ]
  };
}

