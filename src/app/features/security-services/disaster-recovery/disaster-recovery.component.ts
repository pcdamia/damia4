import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-disaster-recovery',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './disaster-recovery.component.html',
  styleUrls: ['./disaster-recovery.component.scss']
})
export class DisasterRecoveryComponent {
  readonly content = {
    title: 'Disaster Recovery Solutions',
    category: 'Data Protection',
    image: 'assets/security/security-disaster-recovery.png',
    icon: 'backup',
    sections: [
      {
        title: 'Why Disaster Recovery Matters',
        content: `Data loss can cripple your business. Whether it's from hardware failure, cyberattacks, natural disasters, or human error, having a comprehensive disaster recovery plan is essential. Our solutions ensure your critical data is protected and can be restored quickly, minimizing downtime and business disruption.`
      },
      {
        title: 'Automated Backup Systems',
        content: `We implement automated backup solutions that continuously protect your data without manual intervention. Our systems perform incremental backups throughout the day, ensuring minimal data loss in the event of a disaster. Backups are stored both locally and in secure cloud environments for maximum redundancy.`
      },
      {
        title: 'Recovery Time Objectives (RTO)',
        content: `Every business has different recovery needs. We work with you to establish Recovery Time Objectives (RTO) and Recovery Point Objectives (RPO) that match your business requirements. Whether you need near-instant recovery or can tolerate a few hours of downtime, we design solutions that meet your specific needs.`
      },
      {
        title: 'Testing & Validation',
        content: `A backup is only as good as your ability to restore it. We regularly test your disaster recovery systems to ensure they work when you need them most. Our testing includes full system restores, partial data recovery, and disaster scenario simulations to validate your recovery procedures.`
      },
      {
        title: 'Compliance & Security',
        content: `Our disaster recovery solutions meet industry compliance standards including HIPAA, FERPA, and SOC 2. All backups are encrypted both in transit and at rest, ensuring your sensitive data remains protected throughout the backup and recovery process.`
      }
    ],
    features: [
      'Automated daily backups',
      'Cloud and local storage',
      'Point-in-time recovery',
      'Regular testing and validation',
      'Encrypted backups',
      'Compliance-ready solutions',
      '24/7 monitoring',
      'Quick recovery times'
    ]
  };
}

