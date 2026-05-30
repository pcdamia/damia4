import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { GaTrackingService } from '../../services/ga-tracking.service';

interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  cta?: string;
}

interface ProcessStep {
  id: number;
  title: string;
  description: string;
}

@Component({
  standalone: true,
  selector: 'app-services',
  imports: [CommonModule, MatIconModule, RouterModule, FormsModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  readonly services: Service[] = [
    {
      id: 'installations',
      title: 'Smart Installations',
      description: 'Complete smart home/office setups, networks, multimedia systems, and recording studios.',
      icon: 'home_work',
      features: ['Smart home/office automation', 'Network infrastructure', 'Multimedia systems', 'Recording studios', 'Computer labs', 'Digital displays', 'Surveillance cameras']
    },
    {
      id: 'software',
      title: 'Software Solutions',
      description: 'Software selection, training, installation, and monitoring for your organization.',
      icon: 'computer',
      features: ['Software selection & training', 'Installation & monitoring', 'Inventory management', 'Custom development', 'Mobile & web applications']
    },
    {
      id: 'networking',
      title: 'Network Infrastructure',
      description: 'Complete network design, cable runs, and infrastructure management.',
      icon: 'router',
      features: ['Network structure & policies', 'Cable runs & installation', 'Cloud computing setup', 'Network shares & permissions', 'Infrastructure management']
    },
    {
      id: 'workspace',
      title: 'Workspace Administration',
      description: 'Google Workspace and Windows Entra administration with complete setup and training.',
      icon: 'admin_panel_settings',
      features: ['Google Workspace admin', 'Windows Entra management', 'Document structuring', 'Drive organization', 'License management']
    },
    {
      id: 'procurement',
      title: 'Hardware & Software Procurement',
      description: 'We source laptops, networking gear, peripherals, and software licenses at discounted rates — matched to your environment and budget.',
      icon: 'inventory_2',
      features: ['Laptops & workstations', 'Networking equipment', 'Peripherals & accessories', 'Software licensing', 'Lifecycle planning', 'Vendor management'],
      cta: 'Get a Quote'
    },
    {
      id: 'pos-food-apps',
      title: 'POS & Food App Setup',
      description: 'Full setup and integration of point-of-sale systems and food ordering apps for restaurants — from hardware to configuration to staff training.',
      icon: 'restaurant',
      features: ['POS system selection & installation', 'Food delivery app integration (Toast, Square, Clover)', 'Online ordering & menu setup', 'Payment processor configuration', 'Kitchen display systems', 'Staff training & onboarding', 'Ongoing support & troubleshooting']
    }
  ];

  readonly specialtyServices: Service[] = [
    {
      id: 'gaming',
      title: 'Gaming & Entertainment',
      description: 'Custom gaming setups, console installations, and entertainment systems.',
      icon: 'sports_esports',
      features: ['Console installations', 'Custom gaming PCs', 'Gaming lighting', 'Display setups', 'Simulators', 'Arcade consoles']
    },
    {
      id: 'design',
      title: 'Digital Design',
      description: 'Professional logo design, icons, and digital branding solutions.',
      icon: 'design_services',
      features: ['Logo design', 'Icon creation', 'Digital branding', 'Visual identity', 'Marketing materials']
    }
  ];

  readonly processSteps: ProcessStep[] = [
    {
      id: 1,
      title: 'Consultation',
      description: 'We start with a thorough assessment of your current technology needs and goals.'
    },
    {
      id: 2,
      title: 'Planning',
      description: 'Our team creates a detailed roadmap tailored to your organization\'s specific requirements.'
    },
    {
      id: 3,
      title: 'Implementation',
      description: 'We execute the plan with precision, keeping you informed every step of the way.'
    },
    {
      id: 4,
      title: 'Support',
      description: 'Ongoing maintenance and support to ensure your systems run smoothly and efficiently.'
    }
  ];

  // "Build Your Setup" quote form state
  quoteNeeds: string[] = [];
  quoteSize = '';
  quoteBudget = '';
  quoteNotes = '';
  quoteSubmitted = false;
  private readonly ga = inject(GaTrackingService);

  toggleNeed(need: string): void {
    const idx = this.quoteNeeds.indexOf(need);
    if (idx >= 0) {
      this.quoteNeeds.splice(idx, 1);
    } else {
      this.quoteNeeds.push(need);
    }
  }

  hasNeed(need: string): boolean {
    return this.quoteNeeds.includes(need);
  }

  submitQuote(): void {
    this.ga.trackEvent('generate_lead', 'engagement', 'quote_request');
    this.quoteSubmitted = true;
  }
}
