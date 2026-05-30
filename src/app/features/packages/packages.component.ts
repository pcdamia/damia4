import { Component, signal, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { firebaseConfig } from '../../../environments/firebase.config';

interface PackageTier {
  id: string;
  name: string;
  description: string;
  features: string[];
  price?: string;
}

interface PackageCategory {
  id: string;
  title: string;
  icon: string;
  overview: string;
  tiers: PackageTier[];
}

@Component({
  standalone: true,
  selector: 'app-packages',
  imports: [CommonModule, MatIconModule, RouterModule, MatCheckboxModule, MatButtonModule, MatSnackBarModule],
  templateUrl: './packages.component.html',
  styleUrls: ['./packages.component.scss']
})
export class PackagesComponent implements OnInit {
  selectedPackages = signal<Set<string>>(new Set());
  isSubmitting = signal(false);
  private firestore: any;
  private platformId = inject(PLATFORM_ID);

  readonly categories: PackageCategory[] = [
    {
      id: 'msp',
      title: 'MSP (Managed Services Provider) Packages',
      icon: 'computer',
      overview: 'Comprehensive IT management and support services for businesses seeking reliability, uptime, and proactive infrastructure care.',
      tiers: [
        {
          id: 'msp-essential',
          name: 'Essential',
          description: '24/7 monitoring, patch management, helpdesk support, system updates.',
          features: [
            '24/7 system monitoring',
            'Patch management',
            'Helpdesk support',
            'System updates',
            'Basic troubleshooting'
          ]
        },
        {
          id: 'msp-professional',
          name: 'Professional',
          description: 'Includes Essential + asset management, endpoint protection, and compliance monitoring.',
          features: [
            'Everything in Essential',
            'Asset management',
            'Endpoint protection',
            'Compliance monitoring',
            'Advanced troubleshooting',
            'Monthly reporting'
          ]
        },
        {
          id: 'msp-enterprise',
          name: 'Enterprise',
          description: 'Includes Professional + IT strategy consulting, disaster recovery planning, and performance optimization.',
          features: [
            'Everything in Professional',
            'IT strategy consulting',
            'Disaster recovery planning',
            'Performance optimization',
            'Dedicated account manager',
            'Quarterly business reviews'
          ]
        }
      ]
    },
    {
      id: 'infrastructure',
      title: 'Infrastructure Services',
      icon: 'cloud',
      overview: 'Design, deployment, and maintenance of physical and cloud infrastructure — ensuring scalability, security, and performance.',
      tiers: [
        {
          id: 'infra-startup',
          name: 'Startup',
          description: 'Cloud setup + basic network security',
          features: [
            'Cloud infrastructure setup (AWS, Azure, Google Cloud)',
            'Basic network security',
            'Initial configuration',
            'Documentation',
            'Basic monitoring'
          ]
        },
        {
          id: 'infra-growth',
          name: 'Growth',
          description: 'Full network optimization + backup & monitoring',
          features: [
            'Everything in Startup',
            'Full network optimization',
            'Backup solutions',
            'Advanced monitoring',
            'Virtualization setup',
            'Security hardening'
          ]
        },
        {
          id: 'infra-enterprise',
          name: 'Enterprise',
          description: 'Hybrid/multi-cloud deployment + high availability systems',
          features: [
            'Everything in Growth',
            'Hybrid/multi-cloud deployment',
            'High availability systems',
            'Disaster recovery',
            'Containerization (Docker, Kubernetes)',
            '24/7 infrastructure support'
          ]
        }
      ]
    },
    {
      id: 'vendor',
      title: 'Vendor Services',
      icon: 'shopping_cart',
      overview: 'We handle procurement, licensing, and vendor negotiations — saving clients time and money while ensuring they get the best deal. We will go out and find the absolute lowest price and stay under budget on most purchases.',
      tiers: [
        {
          id: 'vendor-standard',
          name: 'Standard',
          description: 'Vendor sourcing and quotation comparison',
          features: [
            'Vendor sourcing',
            'Quotation comparison',
            'Price analysis',
            'Basic procurement support',
            'Order placement assistance'
          ]
        },
        {
          id: 'vendor-plus',
          name: 'Plus',
          description: 'Contract negotiation + order tracking',
          features: [
            'Everything in Standard',
            'Contract negotiation',
            'Order tracking',
            'Delivery coordination',
            'Vendor relationship management',
            'Spend reporting'
          ]
        },
        {
          id: 'vendor-premium',
          name: 'Premium',
          description: 'Full procurement lifecycle management + ongoing spend audits',
          features: [
            'Everything in Plus',
            'Full procurement lifecycle management',
            'Ongoing spend audits',
            'License management',
            'Renewal tracking',
            'Cost optimization strategies'
          ]
        }
      ]
    },
    {
      id: 'development',
      title: 'Development Services',
      icon: 'code',
      overview: 'Full-stack development and automation solutions powered by AI and modern technologies.',
      tiers: [
        {
          id: 'dev-launch',
          name: 'Launch',
          description: 'Simple AI bots or websites',
          features: [
            'AI Agent Creation (simple bots)',
            'Basic web development',
            'Simple automation',
            'Basic documentation',
            'Initial setup and deployment'
          ]
        },
        {
          id: 'dev-scale',
          name: 'Scale',
          description: 'Automation integrations and mobile apps',
          features: [
            'Everything in Launch',
            'Advanced AI agents',
            'Workflow automation',
            'Mobile app development (iOS/Android)',
            'System integrations',
            'RPA solutions'
          ]
        },
        {
          id: 'dev-enterprise',
          name: 'Enterprise',
          description: 'Advanced AI agents + governance and compliance systems',
          features: [
            'Everything in Scale',
            'Advanced AI agents',
            'Governance systems',
            'Compliance automation',
            'Group Policies & Procedures',
            'Digital policy frameworks',
            'Enterprise integrations'
          ]
        }
      ]
    },
    {
      id: 'marketing',
      title: 'Marketing Services',
      icon: 'campaign',
      overview: 'Comprehensive digital marketing strategy, content, and growth execution to drive leads and brand presence.',
      tiers: [
        {
          id: 'marketing-starter',
          name: 'Starter',
          description: 'Social setup + basic content and SEO',
          features: [
            'Social media setup',
            'Basic content creation',
            'SEO optimization',
            'Social media management',
            'Basic analytics'
          ]
        },
        {
          id: 'marketing-growth',
          name: 'Growth',
          description: 'Full digital campaign management + analytics',
          features: [
            'Everything in Starter',
            'Full digital campaign management',
            'Paid advertising (Google Ads, Meta, LinkedIn)',
            'Email marketing',
            'CRM integration',
            'Advanced analytics',
            'Performance optimization'
          ]
        },
        {
          id: 'marketing-elite',
          name: 'Elite',
          description: 'Multi-channel strategy + brand and funnel optimization',
          features: [
            'Everything in Growth',
            'Multi-channel strategy',
            'Brand strategy and positioning',
            'Funnel optimization',
            'Content marketing strategy',
            'Marketing automation',
            'Dedicated marketing manager'
          ]
        }
      ]
    }
  ];

  togglePackage(packageId: string): void {
    const current = this.selectedPackages();
    const updated = new Set(current);
    
    if (updated.has(packageId)) {
      updated.delete(packageId);
    } else {
      updated.add(packageId);
    }
    
    this.selectedPackages.set(updated);
  }

  isSelected(packageId: string): boolean {
    return this.selectedPackages().has(packageId);
  }

  getSelectedCount(): number {
    return this.selectedPackages().size;
  }

  clearSelection(): void {
    this.selectedPackages.set(new Set());
  }

  constructor(private snackBar: MatSnackBar) {
    if (isPlatformBrowser(this.platformId)) {
      // Initialize Firebase safely
      const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
      this.firestore = getFirestore(app);
    }
  }

  ngOnInit(): void {
    // Component initialization
  }

  async submitPackages(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    const selected = this.selectedPackages();
    
    if (selected.size === 0) {
      this.snackBar.open('Please select at least one package before submitting.', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    this.isSubmitting.set(true);

    try {
      // Get full package details for selected packages
      const selectedPackageDetails: any[] = [];
      
      this.categories.forEach(category => {
        category.tiers.forEach(tier => {
          if (selected.has(tier.id)) {
            selectedPackageDetails.push({
              categoryId: category.id,
              categoryTitle: category.title,
              tierId: tier.id,
              tierName: tier.name,
              tierDescription: tier.description,
              features: tier.features
            });
          }
        });
      });

      // Create submission document
      const submissionData = {
        selectedPackages: selectedPackageDetails,
        packageIds: Array.from(selected),
        submittedAt: new Date(),
        status: 'new'
      };

      // Save to Firestore
      const packagesRef = collection(this.firestore, 'package_submissions');
      await addDoc(packagesRef, submissionData);

      // Show success toast
      this.snackBar.open('Your package selection has been sent to Damia! We\'ll contact you soon.', 'Close', {
        duration: 5000,
        panelClass: ['success-snackbar']
      });

      // Clear selection after successful submission
      this.clearSelection();
    } catch (error) {
      console.error('Error submitting packages:', error);
      this.snackBar.open('Sorry, there was an error submitting your selection. Please try again.', 'Close', {
        duration: 5000,
        panelClass: ['error-snackbar']
      });
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
