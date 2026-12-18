import { Routes } from '@angular/router';

export const SERVICE_ROUTES: Routes = [
  {
    path: 'msp-services',
    loadComponent: () => import('./msp-services/msp-services.component').then(m => m.MSPServicesComponent),
    data: { title: 'Managed IT Services in NYC', description: 'Managed IT, help desk, cloud management, network monitoring, backup and automation for NYC businesses and schools, delivered by senior engineers.' }
  },
  {
    path: 'msp-services/managed-it',
    loadComponent: () => import('./msp-services/managed-it/managed-it.component').then(m => m.ManagedItComponent),
    data: { title: 'Managed IT Services', description: 'Proactive monitoring, maintenance and expert support that keep your systems running smoothly, from Damia Technologies in Brooklyn, NYC.' }
  },
  {
    path: 'msp-services/cloud-management',
    loadComponent: () => import('./msp-services/cloud-management/cloud-management.component').then(m => m.CloudManagementComponent),
    data: { title: 'Cloud Management & Migration', description: 'Cloud infrastructure management, migration and optimization for AWS, Azure and Google Cloud, for NYC organizations.' }
  },
  {
    path: 'msp-services/help-desk',
    loadComponent: () => import('./msp-services/help-desk/help-desk.component').then(m => m.HelpDeskComponent),
    data: { title: 'IT Help Desk Support', description: 'Responsive help desk support for your staff across phone, email and remote sessions, from a senior-level NYC IT team.' }
  },
  {
    path: 'msp-services/network-monitoring',
    loadComponent: () => import('./msp-services/network-monitoring/network-monitoring.component').then(m => m.NetworkMonitoringComponent),
    data: { title: 'Network Monitoring Services', description: 'Continuous infrastructure monitoring that detects problems early, so outages are fixed before your team notices.' }
  },
  {
    path: 'msp-services/backup-solutions',
    loadComponent: () => import('./msp-services/backup-solutions/backup-solutions.component').then(m => m.BackupSolutionsComponent),
    data: { title: 'Business Backup Solutions', description: 'Automated, multi-location backup systems for NYC businesses and schools, designed to be restorable when you need them.' }
  },
  {
    path: 'msp-services/automation-ai',
    loadComponent: () => import('./msp-services/automation-ai/automation-ai.component').then(m => m.AutomationAIComponent),
    data: { title: 'Automation & AI Agent Development', description: 'Workflow automation and AI agent development that removes repetitive work from your IT and operations.' }
  },
  {
    path: 'infrastructure-services',
    loadComponent: () => import('./infrastructure-services/infrastructure-services.component').then(m => m.InfrastructureServicesComponent),
    data: { title: 'IT Infrastructure Services in NYC', description: 'Network design, wireless, structured cabling, servers, virtualization and data center services, planned and installed by one NYC team.' }
  },
  {
    path: 'infrastructure-services/network-infrastructure',
    loadComponent: () => import('./infrastructure-services/network-infrastructure/network-infrastructure.component').then(m => m.NetworkInfrastructureComponent),
    data: { title: 'Network Design & Installation', description: 'Complete network architecture planning, design and implementation for NYC businesses and schools.' }
  },
  {
    path: 'infrastructure-services/server-management',
    loadComponent: () => import('./infrastructure-services/server-management/server-management.component').then(m => m.ServerManagementComponent),
    data: { title: 'Server Management', description: 'Server setup, configuration and ongoing management for on-premises and hybrid environments.' }
  },
  {
    path: 'infrastructure-services/data-center',
    loadComponent: () => import('./infrastructure-services/data-center/data-center.component').then(m => m.DataCenterComponent),
    data: { title: 'Data Center & Server Room Services', description: 'Data center design and setup, including racks, power and cooling, for organizations that run their own equipment.' }
  },
  {
    path: 'infrastructure-services/cabling-installation',
    loadComponent: () => import('./infrastructure-services/cabling-installation/cabling-installation.component').then(m => m.CablingInstallationComponent),
    data: { title: 'Structured Cabling Installation', description: 'Professional, standards-compliant structured cabling and installation for offices, schools and multi-site operators in NYC.' }
  },
  {
    path: 'infrastructure-services/wireless-networks',
    loadComponent: () => import('./infrastructure-services/wireless-networks/wireless-networks.component').then(m => m.WirelessNetworksComponent),
    data: { title: 'Enterprise Wi-Fi & Wireless Networks', description: 'Wireless site surveys, planning and enterprise-grade Wi-Fi installation for offices, restaurants and schools.' }
  },
  {
    path: 'infrastructure-services/virtualization',
    loadComponent: () => import('./infrastructure-services/virtualization/virtualization.component').then(m => m.VirtualizationComponent),
    data: { title: 'Server & Desktop Virtualization', description: 'Virtual infrastructure design and migration that consolidates servers and simplifies management.' }
  },
  {
    path: 'security-services',
    loadComponent: () => import('./security-services/security-services.component').then(m => m.SecurityServicesComponent),
    data: { title: 'IT Security Services in NYC', description: 'Cybersecurity, disaster recovery, device security and smart access control for NYC businesses and schools.' }
  },
  {
    path: 'security-services/disaster-recovery',
    loadComponent: () => import('./security-services/disaster-recovery/disaster-recovery.component').then(m => m.DisasterRecoveryComponent),
    data: { title: 'Disaster Recovery Solutions', description: 'Disaster recovery planning, automated backup and tested restores so your business keeps running after an outage.' }
  },
  {
    path: 'security-services/lock-n-charge',
    loadComponent: () => import('./security-services/lock-n-charge/lock-n-charge.component').then(m => m.LockNChargeComponent),
    data: { title: 'Lock n Charge Carts', description: 'Secure storage and charging carts for Chromebooks, iPads and laptops in schools and offices.' }
  },
  {
    path: 'security-services/bitdefender',
    loadComponent: () => import('./security-services/bitdefender/bitdefender.component').then(m => m.BitdefenderComponent),
    data: { title: 'Bitdefender Cybersecurity Partner', description: 'Enterprise-grade endpoint and threat protection from Bitdefender, deployed and managed by Damia Technologies.' }
  },
  {
    path: 'security-services/smart-locks',
    loadComponent: () => import('./security-services/smart-locks/smart-locks.component').then(m => m.SmartLocksComponent),
    data: { title: 'Smart Locks & Access Control for Offices', description: 'Keyless entry and modern access control systems for offices and schools, installed and configured for you.' }
  },
  {
    path: 'vendor-services',
    loadComponent: () => import('./vendor-services/vendor-services.component').then(m => m.VendorServicesComponent),
    data: { title: 'IT Procurement & Vendor Services', description: 'Hardware procurement, software licensing, equipment leasing and vendor management with preferred pricing for NYC organizations.' }
  },
  {
    path: 'vendor-services/hardware-procurement',
    loadComponent: () => import('./vendor-services/hardware-procurement/hardware-procurement.component').then(m => m.HardwareProcurementComponent),
    data: { title: 'IT Hardware Procurement', description: 'Streamlined hardware purchasing through our distributors at preferred pricing, delivered and installed.' }
  },
  {
    path: 'vendor-services/software-licensing',
    loadComponent: () => import('./vendor-services/software-licensing/software-licensing.component').then(m => m.SoftwareLicensingComponent),
    data: { title: 'Software Licensing Management', description: 'Software licensing management and optimization so you pay only for what your team uses.' }
  },
  {
    path: 'vendor-services/vendor-management',
    loadComponent: () => import('./vendor-services/vendor-management/vendor-management.component').then(m => m.VendorManagementComponent),
    data: { title: 'IT Vendor Management', description: 'One point of contact for your technology vendors, contracts and renewals.' }
  },
  {
    path: 'vendor-services/technology-partnerships',
    loadComponent: () => import('./vendor-services/technology-partnerships/technology-partnerships.component').then(m => m.TechnologyPartnershipsComponent),
    data: { title: 'Technology Partnerships', description: 'Authorized partner pricing and support from the technology vendors Damia Technologies works with.' }
  },
  {
    path: 'vendor-services/equipment-leasing',
    loadComponent: () => import('./vendor-services/equipment-leasing/equipment-leasing.component').then(m => m.EquipmentLeasingComponent),
    data: { title: 'IT Equipment Leasing', description: 'Flexible equipment leasing and technology refresh programs that spread the cost of IT hardware.' }
  },
  {
    path: 'it-architecture',
    loadComponent: () => import('./it-architecture/it-architecture.component').then(m => m.ItArchitectureComponent),
    data: { title: 'IT Architecture Design', description: 'IT architecture design and implementation that builds a scalable, secure foundation for your business.' }
  },
  {
    path: 'packages',
    loadComponent: () => import('./packages/packages.component').then(m => m.PackagesComponent),
    data: { title: 'Build a Custom IT Package', description: 'Select the IT services you need à la carte and mix packages from different categories into one solution.' }
  },
  {
    path: 'faq',
    loadComponent: () => import('./faq/faq.component').then(m => m.FaqComponent),
    data: { title: 'IT Services FAQ', description: 'Answers to common questions about our IT services, installations and educational technology solutions.' }
  }
];
