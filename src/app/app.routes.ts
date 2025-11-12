import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'services',
    loadComponent: () => import('./features/services/services.component').then(m => m.ServicesComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent)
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
    path: 'damtech/admin',
    loadComponent: () => import('./features/admin/admin.component').then(m => m.AdminComponent)
  },
  {
    path: 'damtech/admin/finance',
    loadComponent: () => import('./features/finance/finance.component').then(m => m.FinanceComponent),
    canActivate: [AuthGuard]
  },
      {
        path: '**',
        redirectTo: ''
      }
];
