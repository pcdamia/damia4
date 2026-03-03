import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'approach',
    loadComponent: () => import('./features/approach/approach.component').then(m => m.ApproachComponent)
  },
  {
    path: 'services',
    loadComponent: () => import('./features/services/services.component').then(m => m.ServicesComponent)
  },
  {
    path: 'industries',
    loadComponent: () => import('./features/industries/industries.component').then(m => m.IndustriesComponent)
  },
  {
    path: 'industries/businesses',
    loadComponent: () => import('./features/industries/businesses/businesses.component').then(m => m.BusinessesComponent)
  },
  {
    path: 'industries/schools',
    loadComponent: () => import('./features/industries/schools/schools.component').then(m => m.SchoolsComponent)
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent)
  },
  {
    path: 'operational-review',
    loadComponent: () => import('./features/operational-review/operational-review.component').then(m => m.OperationalReviewComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent)
  },
  {
    path: 'book',
    loadComponent: () => import('./features/book/book.component').then(m => m.BookComponent)
  },
  {
    path: 'privacy',
    loadComponent: () => import('./features/privacy/privacy.component').then(m => m.PrivacyComponent)
  },
  {
    path: 'terms',
    loadComponent: () => import('./features/terms/terms.component').then(m => m.TermsComponent)
  },
  {
    path: 'sitemap',
    loadComponent: () => import('./features/sitemap/sitemap.component').then(m => m.SitemapComponent)
  },
  {
    path: 'insights',
    loadComponent: () => import('./features/insights/insights.component').then(m => m.InsightsComponent)
  },
  {
    path: 'insights/smart-office',
    loadComponent: () => import('./features/insights/smart-office/smart-office.component').then(m => m.SmartOfficeComponent)
  },
      {
        path: 'insights/network-security',
        loadComponent: () => import('./features/insights/network-security/network-security.component').then(m => m.NetworkSecurityComponent)
      },
      {
        path: 'insights/cloud-migration',
        loadComponent: () => import('./features/insights/cloud-migration/cloud-migration.component').then(m => m.CloudMigrationComponent)
      },
      {
        path: 'insights/budget-planning',
        loadComponent: () => import('./features/insights/budget-planning/budget-planning.component').then(m => m.BudgetPlanningComponent)
      },
      {
        path: 'insights/remote-work',
        loadComponent: () => import('./features/insights/remote-work/remote-work.component').then(m => m.RemoteWorkComponent)
      },
      {
        path: 'insights/data-backup',
        loadComponent: () => import('./features/insights/data-backup/data-backup.component').then(m => m.DataBackupComponent)
      },
      {
        path: 'insights/zero-trust-security',
        loadComponent: () => import('./features/insights/zero-trust-security/zero-trust-security.component').then(m => m.ZeroTrustSecurityComponent)
      },
      {
        path: 'insights/ai-powered-support',
        loadComponent: () => import('./features/insights/ai-powered-support/ai-powered-support.component').then(m => m.AiPoweredSupportComponent)
      },
      {
        path: 'insights/sustainable-it-practices',
        loadComponent: () => import('./features/insights/sustainable-it-practices/sustainable-it-practices.component').then(m => m.SustainableItPracticesComponent)
      },
      {
        path: 'insights/multi-cloud-strategy',
        loadComponent: () => import('./features/insights/multi-cloud-strategy/multi-cloud-strategy.component').then(m => m.MultiCloudStrategyComponent)
      },
      {
        path: 'insights/endpoint-detection-response',
        loadComponent: () => import('./features/insights/endpoint-detection-response/endpoint-detection-response.component').then(m => m.EndpointDetectionResponseComponent)
      },
      {
        path: 'insights/digital-transformation-schools',
        loadComponent: () => import('./features/insights/digital-transformation-schools/digital-transformation-schools.component').then(m => m.DigitalTransformationSchoolsComponent)
      },
      {
        path: 'insights/cost-optimization-cloud',
        loadComponent: () => import('./features/insights/cost-optimization-cloud/cost-optimization-cloud.component').then(m => m.CostOptimizationCloudComponent)
      },
      {
        path: 'insights/mobile-device-management',
        loadComponent: () => import('./features/insights/mobile-device-management/mobile-device-management.component').then(m => m.MobileDeviceManagementComponent)
      },
      {
        path: 'insights/ransomware-prevention',
        loadComponent: () => import('./features/insights/ransomware-prevention/ransomware-prevention.component').then(m => m.RansomwarePreventionComponent)
      },
      {
        path: 'insights/hybrid-work-solutions',
        loadComponent: () => import('./features/insights/hybrid-work-solutions/hybrid-work-solutions.component').then(m => m.HybridWorkSolutionsComponent)
      },
      {
        path: 'insights/serverless-computing',
        loadComponent: () => import('./features/insights/serverless-computing/serverless-computing.component').then(m => m.ServerlessComputingComponent)
      },
      {
        path: 'insights/it-compliance-education',
        loadComponent: () => import('./features/insights/it-compliance-education/it-compliance-education.component').then(m => m.ItComplianceEducationComponent)
      },
      {
        path: 'insights/network-performance-optimization',
        loadComponent: () => import('./features/insights/network-performance-optimization/network-performance-optimization.component').then(m => m.NetworkPerformanceOptimizationComponent)
      },
      {
        path: 'insights/software-asset-management',
        loadComponent: () => import('./features/insights/software-asset-management/software-asset-management.component').then(m => m.SoftwareAssetManagementComponent)
      },
      {
        path: 'insights/disaster-recovery-testing',
        loadComponent: () => import('./features/insights/disaster-recovery-testing/disaster-recovery-testing.component').then(m => m.DisasterRecoveryTestingComponent)
      },
      {
        path: 'insights/iot-security',
        loadComponent: () => import('./features/insights/iot-security/iot-security.component').then(m => m.IotSecurityComponent)
      },
      {
        path: 'insights/containerization-basics',
        loadComponent: () => import('./features/insights/containerization-basics/containerization-basics.component').then(m => m.ContainerizationBasicsComponent)
      },
      {
        path: 'insights/email-security-best-practices',
        loadComponent: () => import('./features/insights/email-security-best-practices/email-security-best-practices.component').then(m => m.EmailSecurityBestPracticesComponent)
      },
      {
        path: 'insights/it-vendor-management',
        loadComponent: () => import('./features/insights/it-vendor-management/it-vendor-management.component').then(m => m.ItVendorManagementComponent)
      },
      {
        path: 'insights/wireless-network-design',
        loadComponent: () => import('./features/insights/wireless-network-design/wireless-network-design.component').then(m => m.WirelessNetworkDesignComponent)
      },
      {
        path: 'insights/identity-access-management',
        loadComponent: () => import('./features/insights/identity-access-management/identity-access-management.component').then(m => m.IdentityAccessManagementComponent)
      },
      {
        path: 'insights/cloud-cost-monitoring',
        loadComponent: () => import('./features/insights/cloud-cost-monitoring/cloud-cost-monitoring.component').then(m => m.CloudCostMonitoringComponent)
      },
      {
        path: 'insights/it-documentation',
        loadComponent: () => import('./features/insights/it-documentation/it-documentation.component').then(m => m.ItDocumentationComponent)
      },
      {
        path: 'insights/phishing-defense',
        loadComponent: () => import('./features/insights/phishing-defense/phishing-defense.component').then(m => m.PhishingDefenseComponent)
      },
      {
        path: 'insights/infrastructure-as-code',
        loadComponent: () => import('./features/insights/infrastructure-as-code/infrastructure-as-code.component').then(m => m.InfrastructureAsCodeComponent)
      },
      {
        path: 'insights/it-training-programs',
        loadComponent: () => import('./features/insights/it-training-programs/it-training-programs.component').then(m => m.ItTrainingProgramsComponent)
      },
      {
        path: 'insights/network-segmentation',
        loadComponent: () => import('./features/insights/network-segmentation/network-segmentation.component').then(m => m.NetworkSegmentationComponent)
      },
      {
        path: 'insights/cloud-backup-solutions',
        loadComponent: () => import('./features/insights/cloud-backup-solutions/cloud-backup-solutions.component').then(m => m.CloudBackupSolutionsComponent)
      },
      {
        path: 'insights/it-procurement-best-practices',
        loadComponent: () => import('./features/insights/it-procurement-best-practices/it-procurement-best-practices.component').then(m => m.ItProcurementBestPracticesComponent)
      },
      {
        path: 'insights/year-end-it-planning',
        loadComponent: () => import('./features/insights/year-end-it-planning/year-end-it-planning.component').then(m => m.YearEndItPlanningComponent)
      },
      {
        path: 'insights/cybersecurity-awareness',
        loadComponent: () => import('./features/insights/cybersecurity-awareness/cybersecurity-awareness.component').then(m => m.CybersecurityAwarenessComponent)
      },
      {
        path: 'insights/it-audit-checklist',
        loadComponent: () => import('./features/insights/it-audit-checklist/it-audit-checklist.component').then(m => m.ItAuditChecklistComponent)
      },
      {
        path: 'faq',
        loadComponent: () => import('./features/faq/faq.component').then(m => m.FaqComponent)
      },
      {
        path: 'it-architecture',
        loadComponent: () => import('./features/it-architecture/it-architecture.component').then(m => m.ItArchitectureComponent)
      },
  {
    path: 'security-services',
    loadComponent: () => import('./features/security-services/security-services.component').then(m => m.SecurityServicesComponent)
  },
  {
    path: 'security-services/disaster-recovery',
    loadComponent: () => import('./features/security-services/disaster-recovery/disaster-recovery.component').then(m => m.DisasterRecoveryComponent)
  },
  {
    path: 'security-services/lock-n-charge',
    loadComponent: () => import('./features/security-services/lock-n-charge/lock-n-charge.component').then(m => m.LockNChargeComponent)
  },
  {
    path: 'security-services/bitdefender',
    loadComponent: () => import('./features/security-services/bitdefender/bitdefender.component').then(m => m.BitdefenderComponent)
  },
  {
    path: 'security-services/smart-locks',
    loadComponent: () => import('./features/security-services/smart-locks/smart-locks.component').then(m => m.SmartLocksComponent)
  },
  {
    path: 'msp-services',
    loadComponent: () => import('./features/msp-services/msp-services.component').then(m => m.MSPServicesComponent)
  },
  {
    path: 'msp-services/managed-it',
    loadComponent: () => import('./features/msp-services/managed-it/managed-it.component').then(m => m.ManagedItComponent)
  },
  {
    path: 'msp-services/cloud-management',
    loadComponent: () => import('./features/msp-services/cloud-management/cloud-management.component').then(m => m.CloudManagementComponent)
  },
  {
    path: 'msp-services/help-desk',
    loadComponent: () => import('./features/msp-services/help-desk/help-desk.component').then(m => m.HelpDeskComponent)
  },
  {
    path: 'msp-services/network-monitoring',
    loadComponent: () => import('./features/msp-services/network-monitoring/network-monitoring.component').then(m => m.NetworkMonitoringComponent)
  },
  {
    path: 'msp-services/backup-solutions',
    loadComponent: () => import('./features/msp-services/backup-solutions/backup-solutions.component').then(m => m.BackupSolutionsComponent)
  },
  {
    path: 'msp-services/automation-ai',
    loadComponent: () => import('./features/msp-services/automation-ai/automation-ai.component').then(m => m.AutomationAIComponent)
  },
  {
    path: 'infrastructure-services',
    loadComponent: () => import('./features/infrastructure-services/infrastructure-services.component').then(m => m.InfrastructureServicesComponent)
  },
  {
    path: 'infrastructure-services/network-infrastructure',
    loadComponent: () => import('./features/infrastructure-services/network-infrastructure/network-infrastructure.component').then(m => m.NetworkInfrastructureComponent)
  },
  {
    path: 'infrastructure-services/server-management',
    loadComponent: () => import('./features/infrastructure-services/server-management/server-management.component').then(m => m.ServerManagementComponent)
  },
  {
    path: 'infrastructure-services/data-center',
    loadComponent: () => import('./features/infrastructure-services/data-center/data-center.component').then(m => m.DataCenterComponent)
  },
  {
    path: 'infrastructure-services/cabling-installation',
    loadComponent: () => import('./features/infrastructure-services/cabling-installation/cabling-installation.component').then(m => m.CablingInstallationComponent)
  },
  {
    path: 'infrastructure-services/wireless-networks',
    loadComponent: () => import('./features/infrastructure-services/wireless-networks/wireless-networks.component').then(m => m.WirelessNetworksComponent)
  },
  {
    path: 'infrastructure-services/virtualization',
    loadComponent: () => import('./features/infrastructure-services/virtualization/virtualization.component').then(m => m.VirtualizationComponent)
  },
  {
    path: 'vendor-services',
    loadComponent: () => import('./features/vendor-services/vendor-services.component').then(m => m.VendorServicesComponent)
  },
  {
    path: 'vendor-services/hardware-procurement',
    loadComponent: () => import('./features/vendor-services/hardware-procurement/hardware-procurement.component').then(m => m.HardwareProcurementComponent)
  },
  {
    path: 'vendor-services/software-licensing',
    loadComponent: () => import('./features/vendor-services/software-licensing/software-licensing.component').then(m => m.SoftwareLicensingComponent)
  },
  {
    path: 'vendor-services/vendor-management',
    loadComponent: () => import('./features/vendor-services/vendor-management/vendor-management.component').then(m => m.VendorManagementComponent)
  },
  {
    path: 'vendor-services/technology-partnerships',
    loadComponent: () => import('./features/vendor-services/technology-partnerships/technology-partnerships.component').then(m => m.TechnologyPartnershipsComponent)
  },
  {
    path: 'vendor-services/equipment-leasing',
    loadComponent: () => import('./features/vendor-services/equipment-leasing/equipment-leasing.component').then(m => m.EquipmentLeasingComponent)
  },
  {
    path: 'packages',
    loadComponent: () => import('./features/packages/packages.component').then(m => m.PackagesComponent)
  },
  {
    path: 'marketplace',
    loadComponent: () => import('./features/marketplace/marketplace.component').then(m => m.MarketplaceComponent)
  },
  {
    path: '**',
        redirectTo: ''
      }
];
