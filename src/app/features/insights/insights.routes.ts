import { Type } from '@angular/core';
import { Routes } from '@angular/router';
import { INSIGHTS } from './insights.data';

const LOADERS: Record<string, () => Promise<Type<unknown>>> = {
  'ai-powered-support': () => import('./ai-powered-support/ai-powered-support.component').then(m => m.AiPoweredSupportComponent),
  'budget-planning': () => import('./budget-planning/budget-planning.component').then(m => m.BudgetPlanningComponent),
  'cloud-backup-solutions': () => import('./cloud-backup-solutions/cloud-backup-solutions.component').then(m => m.CloudBackupSolutionsComponent),
  'cloud-cost-monitoring': () => import('./cloud-cost-monitoring/cloud-cost-monitoring.component').then(m => m.CloudCostMonitoringComponent),
  'cloud-migration': () => import('./cloud-migration/cloud-migration.component').then(m => m.CloudMigrationComponent),
  'containerization-basics': () => import('./containerization-basics/containerization-basics.component').then(m => m.ContainerizationBasicsComponent),
  'cost-optimization-cloud': () => import('./cost-optimization-cloud/cost-optimization-cloud.component').then(m => m.CostOptimizationCloudComponent),
  'cybersecurity-awareness': () => import('./cybersecurity-awareness/cybersecurity-awareness.component').then(m => m.CybersecurityAwarenessComponent),
  'data-backup': () => import('./data-backup/data-backup.component').then(m => m.DataBackupComponent),
  'digital-transformation-schools': () => import('./digital-transformation-schools/digital-transformation-schools.component').then(m => m.DigitalTransformationSchoolsComponent),
  'disaster-recovery-testing': () => import('./disaster-recovery-testing/disaster-recovery-testing.component').then(m => m.DisasterRecoveryTestingComponent),
  'email-security-best-practices': () => import('./email-security-best-practices/email-security-best-practices.component').then(m => m.EmailSecurityBestPracticesComponent),
  'endpoint-detection-response': () => import('./endpoint-detection-response/endpoint-detection-response.component').then(m => m.EndpointDetectionResponseComponent),
  'hybrid-work-solutions': () => import('./hybrid-work-solutions/hybrid-work-solutions.component').then(m => m.HybridWorkSolutionsComponent),
  'identity-access-management': () => import('./identity-access-management/identity-access-management.component').then(m => m.IdentityAccessManagementComponent),
  'infrastructure-as-code': () => import('./infrastructure-as-code/infrastructure-as-code.component').then(m => m.InfrastructureAsCodeComponent),
  'iot-security': () => import('./iot-security/iot-security.component').then(m => m.IotSecurityComponent),
  'it-audit-checklist': () => import('./it-audit-checklist/it-audit-checklist.component').then(m => m.ItAuditChecklistComponent),
  'it-compliance-education': () => import('./it-compliance-education/it-compliance-education.component').then(m => m.ItComplianceEducationComponent),
  'it-documentation': () => import('./it-documentation/it-documentation.component').then(m => m.ItDocumentationComponent),
  'it-procurement-best-practices': () => import('./it-procurement-best-practices/it-procurement-best-practices.component').then(m => m.ItProcurementBestPracticesComponent),
  'it-training-programs': () => import('./it-training-programs/it-training-programs.component').then(m => m.ItTrainingProgramsComponent),
  'it-vendor-management': () => import('./it-vendor-management/it-vendor-management.component').then(m => m.ItVendorManagementComponent),
  'mobile-device-management': () => import('./mobile-device-management/mobile-device-management.component').then(m => m.MobileDeviceManagementComponent),
  'multi-cloud-strategy': () => import('./multi-cloud-strategy/multi-cloud-strategy.component').then(m => m.MultiCloudStrategyComponent),
  'network-performance-optimization': () => import('./network-performance-optimization/network-performance-optimization.component').then(m => m.NetworkPerformanceOptimizationComponent),
  'network-security': () => import('./network-security/network-security.component').then(m => m.NetworkSecurityComponent),
  'network-segmentation': () => import('./network-segmentation/network-segmentation.component').then(m => m.NetworkSegmentationComponent),
  'phishing-defense': () => import('./phishing-defense/phishing-defense.component').then(m => m.PhishingDefenseComponent),
  'ransomware-prevention': () => import('./ransomware-prevention/ransomware-prevention.component').then(m => m.RansomwarePreventionComponent),
  'remote-work': () => import('./remote-work/remote-work.component').then(m => m.RemoteWorkComponent),
  'serverless-computing': () => import('./serverless-computing/serverless-computing.component').then(m => m.ServerlessComputingComponent),
  'smart-office': () => import('./smart-office/smart-office.component').then(m => m.SmartOfficeComponent),
  'software-asset-management': () => import('./software-asset-management/software-asset-management.component').then(m => m.SoftwareAssetManagementComponent),
  'sustainable-it-practices': () => import('./sustainable-it-practices/sustainable-it-practices.component').then(m => m.SustainableItPracticesComponent),
  'wireless-network-design': () => import('./wireless-network-design/wireless-network-design.component').then(m => m.WirelessNetworkDesignComponent),
  'year-end-it-planning': () => import('./year-end-it-planning/year-end-it-planning.component').then(m => m.YearEndItPlanningComponent),
  'zero-trust-security': () => import('./zero-trust-security/zero-trust-security.component').then(m => m.ZeroTrustSecurityComponent),
};

/** One prerendered route per article; title, description and Article JSON-LD come from INSIGHTS. */
export const INSIGHT_ROUTES: Routes = INSIGHTS.map(insight => ({
  path: `insights/${insight.id}`,
  loadComponent: LOADERS[insight.id],
  data: {
    title: insight.title,
    description: insight.description,
    article: { headline: insight.title, datePublished: insight.date, image: insight.image }
  }
}));
