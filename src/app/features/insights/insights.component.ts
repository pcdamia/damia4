import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

interface InsightCard {
  id: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
}

const FEATURED_IDS = ['it-vendor-management', 'budget-planning', 'disaster-recovery-testing'];
const PAGE_SIZE = 12;

const FILTER_OPTIONS: { value: string; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'security', label: 'Security' },
  { value: 'continuity', label: 'Continuity' },
  { value: 'lifecycle', label: 'Lifecycle' },
  { value: 'vendors', label: 'Vendors' }
];

@Component({
  standalone: true,
  selector: 'app-insights',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './insights.component.html',
  styleUrls: ['./insights.component.scss']
})
export class InsightsComponent {
  readonly filterOptions = FILTER_OPTIONS;
  readonly selectedFilter = signal<string>('all');
  readonly currentPage = signal<number>(1);

  readonly insights: InsightCard[] = [
    // November 2025
    {
      id: 'it-audit-checklist',
      title: 'IT Audit Checklist for Small Organizations',
      description: 'A comprehensive checklist to help small organizations prepare for IT audits and ensure compliance.',
      category: 'Compliance',
      readTime: '6 min read',
      date: '2025-11-18',
      image: 'assets/insights/budget-planning.png'
    },
    {
      id: 'cybersecurity-awareness',
      title: 'Building a Cybersecurity Awareness Culture',
      description: 'Learn how to create a security-first culture in your organization through training and awareness programs.',
      category: 'Security',
      readTime: '7 min read',
      date: '2025-10-15',
      image: 'assets/insights/network-security.png'
    },
    {
      id: 'year-end-it-planning',
      title: 'Year-End IT Planning: Setting Up for Success',
      description: 'Strategic planning guide for preparing your IT infrastructure for the upcoming year.',
      category: 'Planning',
      readTime: '8 min read',
      date: '2025-10-01',
      image: 'assets/insights/budget-planning.png'
    },
    {
      id: 'it-procurement-best-practices',
      title: 'IT Procurement Best Practices',
      description: 'How to make smart purchasing decisions and get the best value for your IT investments.',
      category: 'Planning',
      readTime: '7 min read',
      date: '2025-09-17',
      image: 'assets/insights/budget-planning.png'
    },
    {
      id: 'cloud-backup-solutions',
      title: 'Cloud Backup Solutions: What You Need to Know',
      description: 'Understanding cloud backup options and choosing the right solution for your organization.',
      category: 'Data Protection',
      readTime: '6 min read',
      date: '2025-09-10',
      image: 'assets/insights/budget-planning.png'
    },
    {
      id: 'network-segmentation',
      title: 'Network Segmentation: Enhancing Security',
      description: 'How network segmentation can improve security and limit the impact of potential breaches.',
      category: 'Security',
      readTime: '7 min read',
      date: '2025-09-03',
      image: 'assets/insights/network-security.png'
    },
    {
      id: 'it-training-programs',
      title: 'Building Effective IT Training Programs',
      description: 'Create training programs that improve IT skills and reduce support tickets.',
      category: 'Planning',
      readTime: '6 min read',
      date: '2025-08-27',
      image: 'assets/insights/budget-planning.png'
    },
    {
      id: 'infrastructure-as-code',
      title: 'Infrastructure as Code: Automating Your IT',
      description: 'Learn how to manage and provision IT infrastructure using code and automation.',
      category: 'Automation',
      readTime: '9 min read',
      date: '2025-08-20',
      image: 'assets/insights/smart-office.png'
    },
    {
      id: 'phishing-defense',
      title: 'Phishing Defense Strategies for Organizations',
      description: 'Comprehensive strategies to protect your organization from phishing attacks.',
      category: 'Security',
      readTime: '8 min read',
      date: '2025-08-13',
      image: 'assets/insights/network-security.png'
    },
    {
      id: 'it-documentation',
      title: 'IT Documentation: Why It Matters and How to Start',
      description: 'The importance of IT documentation and practical steps to get started.',
      category: 'Planning',
      readTime: '7 min read',
      date: '2025-08-06',
      image: 'assets/insights/budget-planning.png'
    },
    {
      id: 'cloud-cost-monitoring',
      title: 'Cloud Cost Monitoring and Alerting',
      description: 'Tools and strategies to monitor cloud spending and avoid unexpected bills.',
      category: 'Cloud Computing',
      readTime: '6 min read',
      date: '2025-07-30',
      image: 'assets/insights/budget-planning.png'
    },
    {
      id: 'identity-access-management',
      title: 'Identity and Access Management (IAM) Fundamentals',
      description: 'Understanding IAM and implementing proper access controls in your organization.',
      category: 'Security',
      readTime: '7 min read',
      date: '2025-07-23',
      image: 'assets/insights/network-security.png'
    },
    {
      id: 'wireless-network-design',
      title: 'Wireless Network Design for Modern Offices',
      description: 'Best practices for designing and deploying wireless networks in office environments.',
      category: 'Infrastructure',
      readTime: '8 min read',
      date: '2025-07-16',
      image: 'assets/insights/network-security.png'
    },
    {
      id: 'it-vendor-management',
      title: 'IT Vendor Management: Building Strong Partnerships',
      description: 'How to effectively manage IT vendors and build productive long-term relationships.',
      category: 'Planning',
      readTime: '6 min read',
      date: '2025-07-09',
      image: 'assets/insights/budget-planning.png'
    },
    {
      id: 'email-security-best-practices',
      title: 'Email Security Best Practices',
      description: 'Essential email security measures to protect your organization from threats.',
      category: 'Security',
      readTime: '7 min read',
      date: '2025-07-02',
      image: 'assets/insights/network-security.png'
    },
    {
      id: 'containerization-basics',
      title: 'Containerization Basics: Docker and Kubernetes',
      description: 'An introduction to containerization and how it can benefit your IT infrastructure.',
      category: 'Cloud Computing',
      readTime: '9 min read',
      date: '2025-06-25',
      image: 'assets/insights/data-migration.png'
    },
    {
      id: 'iot-security',
      title: 'IoT Security: Protecting Connected Devices',
      description: 'Security considerations for Internet of Things devices in your organization.',
      category: 'Security',
      readTime: '8 min read',
      date: '2025-06-18',
      image: 'assets/insights/network-security.png'
    },
    {
      id: 'disaster-recovery-testing',
      title: 'Disaster Recovery Testing: Why It Matters',
      description: 'The importance of regularly testing your disaster recovery plans.',
      category: 'Data Protection',
      readTime: '6 min read',
      date: '2025-06-11',
      image: 'assets/insights/budget-planning.png'
    },
    {
      id: 'software-asset-management',
      title: 'Software Asset Management Best Practices',
      description: 'How to effectively manage software licenses and reduce costs.',
      category: 'Planning',
      readTime: '7 min read',
      date: '2025-06-04',
      image: 'assets/insights/budget-planning.png'
    },
    {
      id: 'network-performance-optimization',
      title: 'Network Performance Optimization Techniques',
      description: 'Practical techniques to improve network speed and reliability.',
      category: 'Infrastructure',
      readTime: '6 min read',
      date: '2025-05-28',
      image: 'assets/insights/network-security.png'
    },
    {
      id: 'it-compliance-education',
      title: 'IT Compliance for Educational Institutions',
      description: 'Understanding compliance requirements for schools and educational organizations.',
      category: 'Compliance',
      readTime: '8 min read',
      date: '2025-05-21',
      image: 'assets/insights/budget-planning.png'
    },
    {
      id: 'serverless-computing',
      title: 'Serverless Computing: When and Why to Use It',
      description: 'Understanding serverless architecture and when it makes sense for your organization.',
      category: 'Cloud Computing',
      readTime: '7 min read',
      date: '2025-05-14',
      image: 'assets/insights/data-migration.png'
    },
    {
      id: 'hybrid-work-solutions',
      title: 'Hybrid Work Solutions: Best of Both Worlds',
      description: 'Technology solutions to support hybrid work environments effectively.',
      category: 'Remote Work',
      readTime: '8 min read',
      date: '2025-05-07',
      image: 'assets/insights/remote-work.png'
    },
    {
      id: 'ransomware-prevention',
      title: 'Ransomware Prevention: A Comprehensive Guide',
      description: 'Complete guide to protecting your organization from ransomware attacks.',
      category: 'Security',
      readTime: '9 min read',
      date: '2025-04-30',
      image: 'assets/insights/network-security.png'
    },
    {
      id: 'mobile-device-management',
      title: 'Mobile Device Management for Schools',
      description: 'Best practices for managing mobile devices in educational environments.',
      category: 'Education',
      readTime: '7 min read',
      date: '2025-04-23',
      image: 'assets/insights/remote-work.png'
    },
    {
      id: 'cost-optimization-cloud',
      title: 'Cloud Cost Optimization Strategies',
      description: 'Practical strategies to reduce cloud computing costs without sacrificing performance.',
      category: 'Cloud Computing',
      readTime: '6 min read',
      date: '2025-04-16',
      image: 'assets/insights/budget-planning.png'
    },
    {
      id: 'digital-transformation-schools',
      title: 'Digital Transformation in K-12 Education',
      description: 'How schools can successfully transform their technology infrastructure and teaching methods.',
      category: 'Education',
      readTime: '10 min read',
      date: '2025-04-09',
      image: 'assets/insights/smart-office.png'
    },
    {
      id: 'endpoint-detection-response',
      title: 'Endpoint Detection and Response (EDR) Essentials',
      description: 'Understanding EDR solutions and how they protect your endpoints from threats.',
      category: 'Security',
      readTime: '8 min read',
      date: '2025-04-02',
      image: 'assets/insights/network-security.png'
    },
    {
      id: 'multi-cloud-strategy',
      title: 'Multi-Cloud Strategy: Avoiding Vendor Lock-In',
      description: 'How to implement a multi-cloud strategy to maintain flexibility and avoid vendor lock-in.',
      category: 'Cloud Computing',
      readTime: '9 min read',
      date: '2025-03-26',
      image: 'assets/insights/data-migration.png'
    },
    {
      id: 'sustainable-it-practices',
      title: 'Sustainable IT Practices for Modern Organizations',
      description: 'How to reduce your IT carbon footprint while maintaining efficiency and performance.',
      category: 'Sustainability',
      readTime: '7 min read',
      date: '2025-03-19',
      image: 'assets/insights/budget-planning.png'
    },
    {
      id: 'ai-powered-support',
      title: 'AI-Powered IT Support: The Future of Help Desks',
      description: 'How artificial intelligence is transforming IT support and improving user experiences.',
      category: 'Automation',
      readTime: '6 min read',
      date: '2025-03-12',
      image: 'assets/insights/smart-office.png'
    },
    {
      id: 'zero-trust-security',
      title: 'Implementing Zero Trust Security Architecture',
      description: 'A comprehensive guide to implementing Zero Trust security principles in your organization.',
      category: 'Security',
      readTime: '8 min read',
      date: '2025-03-05',
      image: 'assets/insights/network-security.png'
    },
    // Original insights (keeping for reference)
    {
      id: 'smart-office',
      title: 'The Complete Guide to Smart Office Setup',
      description: 'Learn how to transform your workspace with smart technology that increases productivity and reduces costs.',
      category: 'Smart Technology',
      readTime: '5 min read',
      date: '2024-01-15',
      image: 'assets/insights/smart-office.png'
    },
    {
      id: 'network-security',
      title: 'Essential Network Security for Small Businesses',
      description: 'Protect your business with these fundamental network security practices that every organization should implement.',
      category: 'Security',
      readTime: '7 min read',
      date: '2024-01-10',
      image: 'assets/insights/network-security.png'
    },
    {
      id: 'cloud-migration',
      title: 'Cloud Migration Best Practices for Schools',
      description: 'A step-by-step guide to migrating your school\'s infrastructure to the cloud while maintaining security and compliance.',
      category: 'Cloud Computing',
      readTime: '10 min read',
      date: '2024-01-05',
      image: 'assets/insights/data-migration.png'
    },
    {
      id: 'budget-planning',
      title: 'IT Budget Planning for Small Organizations',
      description: 'How to create an effective IT budget that maximizes value while staying within your financial constraints.',
      category: 'Planning',
      readTime: '6 min read',
      date: '2024-01-01',
      image: 'assets/insights/budget-planning.png'
    },
    {
      id: 'remote-work',
      title: 'Building a Secure Remote Work Infrastructure',
      description: 'Essential tools and practices for supporting remote work while maintaining security and productivity.',
      category: 'Remote Work',
      readTime: '8 min read',
      date: '2023-12-28',
      image: 'assets/insights/remote-work.png'
    },
    {
      id: 'data-backup',
      title: 'Data Backup Strategies That Actually Work',
      description: 'Learn the 3-2-1 backup rule and other proven strategies to protect your organization\'s critical data.',
      category: 'Data Protection',
      readTime: '4 min read',
      date: '2023-12-25',
      image: 'assets/insights/budget-planning.png'
    }
  ];

  readonly featuredInsights = computed(() =>
    this.insights.filter(i => FEATURED_IDS.includes(i.id))
  );

  readonly libraryInsights = computed(() =>
    this.insights.filter(i => !FEATURED_IDS.includes(i.id))
  );

  readonly filteredLibrary = computed(() => {
    const filter = this.selectedFilter();
    const library = this.libraryInsights();
    if (filter === 'all') return library;
    return library.filter(i => this.matchesFilter(i, filter));
  });

  readonly displayedLibrary = computed(() => {
    const list = this.filteredLibrary();
    const page = this.currentPage();
    return list.slice(0, page * PAGE_SIZE);
  });

  readonly hasMore = computed(() => {
    const list = this.filteredLibrary();
    const page = this.currentPage();
    return list.length > page * PAGE_SIZE;
  });

  setFilter(value: string): void {
    this.selectedFilter.set(value);
    this.currentPage.set(1);
  }

  loadMore(): void {
    this.currentPage.update(p => p + 1);
  }

  private matchesFilter(insight: InsightCard, filter: string): boolean {
    switch (filter) {
      case 'security':
        return insight.category === 'Security';
      case 'continuity':
        return insight.category === 'Data Protection';
      case 'lifecycle':
        return insight.category === 'Planning';
      case 'vendors': {
        const t = (insight.title + ' ' + insight.description).toLowerCase();
        return /vendor|procurement|licensing|asset|partnership/.test(t);
      }
      default:
        return true;
    }
  }
}
