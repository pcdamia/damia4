import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'ai-powered-support',
    loadChildren: () => import('./ai-powered-support/ai-powered-support.component').then(m => m.AiPoweredSupportComponent)
  },
  {
    path: 'cloud-backup-solutions',
    loadChildren: () => import('./cloud-backup-solutions/cloud-backup-solutions.component').then(m => m.CloudBackupSolutionsComponent)
  },
  {
    path: 'cloud-cost-monitoring',
    loadChildren: () => import('./cloud-cost-monitoring/cloud-cost-monitoring.component').then(m => m.CloudCostMonitoringComponent)
  },
  {
    path: 'containerization-basics',
    loadChildren: () => import('./containerization-basics/containerization-basics.component').then(m => m.ContainerizationBasicsComponent)
  },
  {
    path: 'cost-optimization-cloud',
    loadChildren: () => import('./cost-optimization-cloud/cost-optimization-cloud.component').then(m => m.CostOptimizationCloudComponent)
  },
  {
    path: 'cybersecurity-awareness',
    loadChildren: () => import('./cybersecurity-awareness/cybersecurity-awareness.component').then(m => m.CybersecurityAwarenessComponent)
  },
  {
    path: 'digital-transformation-schools',
    loadChildren: () => import('./digital-transformation-schools/digital-transformation-schools.component').then(m => m.DigitalTransformationSchoolsComponent)
  },
  {
    path: 'disaster-recovery-testing',
    loadChildren: () => import('./disaster-recovery-testing/disaster-recovery-testing.component').then(m => m.DisasterRecoveryTestingComponent)
  },
  {
    path: 'email-security-best-practices',
    loadChildren: () => import('./email-security-best-practices/email-security-best-practices.component').then(m => m.EmailSecurityBestPracticesComponent)
  },
  {
    path: 'endpoint-detection-response',
    loadChildren: () => import('./endpoint-detection-response/endpoint-detection-response.component').then(m => m.EndpointDetectionResponseComponent)
  },
  {
    path: 'hybrid-work-solutions',
    loadChildren: () => import('./hybrid-work-solutions/hybrid-work-solutions.component').then(m => m.HybridWorkSolutionsComponent)
  },
  {
    path: 'identity-access-management',
    loadChildren: () => import('./identity-access-management/identity-access-management.component').then(m => m.IdentityAccessManagementComponent)
  },
  {
    path: 'infrastructure-as-code',
    loadChildren: () => import('./infrastructure-as-code/infrastructure-as-code.component').then(m => m.InfrastructureAsCodeComponent)
  },
  {
    path: 'iot-security',
    loadChildren: () => import('./iot-security/iot-security.component').then(m => m.IotSecurityComponent)
  },
  {
    path: 'it-audit-checklist',
    loadChildren: () => import('./it-audit-checklist/it-audit-checklist.component').then(m => m.ItAuditChecklistComponent)
  },
  {
    path: 'it-compliance-education',
    loadChildren: () => import('./it-compliance-education/it-compliance-education.component').then(m => m.ItComplianceEducationComponent)
  },
  {
    path: 'it-documentation',
    loadChildren: () => import('./it-documentation/it-documentation.component').then(m => m.ItDocumentationComponent)
  },
  {
    path: 'it-procurement-best-practices',
    loadChildren: () => import('./it-procurement-best-practices/it-procurement-best-practices.component').then(m => m.ItProcurementBestPracticesComponent)
  },
  {
    path: 'it-training-programs',
    loadChildren: () => import('./it-training-programs/it-training-programs.component').then(m => m.ItTrainingProgramsComponent)
  },
  {
    path: 'it-vendor-management',
    loadChildren: () => import('./it-vendor-management/it-vendor-management.component').then(m => m.ItVendorManagementComponent)
  },
  {
    path: 'mobile-device-management',
    loadChildren: () => import('./mobile-device-management/mobile-device-management.component').then(m => m.MobileDeviceManagementComponent)
  },
  {
    path: 'multi-cloud-strategy',
    loadChildren: () => import('./multi-cloud-strategy/multi-cloud-strategy.component').then(m => m.MultiCloudStrategyComponent)
  },
  {
    path: 'network-performance-optimization',
    loadChildren: () => import('./network-performance-optimization/network-performance-optimization.component').then(m => m.NetworkPerformanceOptimizationComponent)
  },
  {
    path: 'network-security',
    loadChildren: () => import('./network-security/network-security.component').then(m => m.NetworkSecurityComponent)
  },
  {
    path: 'network-segmentation',
    loadChildren: () => import('./network-segmentation/network-segmentation.component').then(m => m.NetworkSegmentationComponent)
  },
  {
    path: 'phishing-defense',
    loadChildren: () => import('./phishing-defense/phishing-defense.component').then(m => m.PhishingDefenseComponent)
  },
  {
    path: 'ransomware-prevention',
    loadChildren: () => import('./ransomware-prevention/ransomware-prevention.component').then(m => m.RansomwarePreventionComponent)
  },
  {
    path: 'serverless-computing',
    loadChildren: () => import('./serverless-computing/serverless-computing.component').then(m => m.ServerlessComputingComponent)
  },
  {
    path: 'smart-office',
    loadChildren: () => import('./smart-office/smart-office.component').then(m => m.SmartOfficeComponent)
  },
  {
    path: 'software-asset-management',
    loadChildren: () => import('./software-asset-management/software-asset-management.component').then(m => m.SoftwareAssetManagementComponent)
  },
  {
    path: 'sustainable-it-practices',
    loadChildren: () => import('./sustainable-it-practices/sustainable-it-practices.component').then(m => m.SustainableItPracticesComponent)
  },
  {
    path: 'wireless-network-design',
    loadChildren: () => import('./wireless-network-design/wireless-network-design.component').then(m => m.WirelessNetworkDesignComponent)
  },
  {
    path: 'year-end-it-planning',
    loadChildren: () => import('./year-end-it-planning/year-end-it-planning.component').then(m => m.YearEndItPlanningComponent)
  },
  {
    path: 'zero-trust-security',
    loadChildren: () => import('./zero-trust-security/zero-trust-security.component').then(m => m.ZeroTrustSecurityComponent)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InsightsRoutingModule { }
