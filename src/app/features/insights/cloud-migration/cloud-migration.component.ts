import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-cloud-migration',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './cloud-migration.component.html',
  styleUrls: ['./cloud-migration.component.scss']
})
export class CloudMigrationComponent {
  readonly content = {
    title: 'Cloud Migration Best Practices for Schools',
    category: 'Cloud Computing',
    date: '2024-01-05',
    readTime: '10 min read',
    image: 'assets/insights/data-migration.png',
    sections: [
      {
        title: 'Why Schools Need Cloud Migration',
        content: `Educational institutions are increasingly moving to cloud-based solutions to improve accessibility, reduce IT overhead, and enable remote learning. Cloud migration allows schools to access their data and applications from anywhere, scale resources as needed, and reduce the burden on limited IT staff.`
      },
      {
        title: 'Planning Your Migration',
        content: `Start with a comprehensive assessment of your current infrastructure. Identify which systems are critical, which can be migrated first, and which require special handling. Create a phased migration plan that minimizes disruption to daily operations. Consider starting with non-critical systems to build confidence and experience.`
      },
      {
        title: 'Security and Compliance Considerations',
        content: `Schools handle sensitive student data, so security and compliance (FERPA, COPPA) are paramount. Choose cloud providers with strong security certifications, implement proper access controls, and ensure data encryption both in transit and at rest. Regular security audits and staff training are essential.`
      },
      {
        title: 'Cost Management',
        content: `While cloud services can reduce upfront costs, it's important to monitor usage to avoid unexpected bills. Implement cost monitoring tools, set up budgets and alerts, and regularly review your cloud spending. Consider reserved instances for predictable workloads to save money.`
      },
      {
        title: 'Training and Change Management',
        content: `Successful cloud migration requires buy-in from all stakeholders. Provide comprehensive training for teachers, administrators, and IT staff. Create clear documentation and support resources. Address concerns proactively and celebrate small wins to build momentum.`
      }
    ]
  };
}

