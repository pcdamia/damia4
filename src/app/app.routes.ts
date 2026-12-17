import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
    data: { title: 'Home', description: 'Managed IT and infrastructure for small businesses and schools in NYC. Senior-level support, E-Rate expertise, and discounted hardware sourcing.' }
  },
  {
    path: 'approach',
    loadComponent: () => import('./features/approach/approach.component').then(m => m.ApproachComponent),
    data: { title: 'Our Approach', description: 'How Damia Technologies handles IT infrastructure with a calm, documentation-first approach for NYC teams.' }
  },
  {
    path: 'services',
    loadComponent: () => import('./features/services/services.component').then(m => m.ServicesComponent),
    data: { title: 'Capabilities', description: 'Explore our IT services: Smart installations, network infrastructure, workspace administration, and POS setups.' }
  },
  {
    path: 'industries',
    loadComponent: () => import('./features/industries/industries.component').then(m => m.IndustriesComponent),
    data: { title: 'Industries We Serve', description: 'Tailored IT solutions for NYC schools and small businesses. We focus on uptime, revenue workflows, and student engagement.' }
  },
  {
    path: 'industries/businesses',
    loadComponent: () => import('./features/industries/businesses/businesses.component').then(m => m.BusinessesComponent),
    data: { title: 'IT for Small Businesses & Restaurants', description: 'Uptime and revenue workflow optimization for NYC restaurants, franchises, and multi-site businesses.' }
  },
  {
    path: 'industries/schools',
    loadComponent: () => import('./features/industries/schools/schools.component').then(m => m.SchoolsComponent),
    data: { title: 'IT for Schools & Institutions', description: 'Device ecosystems, E-Rate expertise, and network infrastructure planning for device-heavy school environments.' }
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent),
    data: { title: 'About Us', description: 'Learn about Damia Technologies and our 20+ years of senior-level IT experience in healthcare, education, and enterprise.' }
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent),
    data: { title: 'Contact', description: 'Get in touch with Damia Technologies for senior-level IT support and procurement in NYC.' }
  },
  {
    path: 'book',
    loadComponent: () => import('./features/book/book.component').then(m => m.BookComponent),
    data: { title: 'Book a Call', description: 'Schedule a 20-minute call to discuss your IT friction points and see if Damia is a fit for your team.' }
  },
  {
    path: 'marketplace',
    loadComponent: () => import('./features/marketplace/marketplace.component').then(m => m.MarketplaceComponent),
    data: { title: 'Marketplace · Network Hardware', description: 'Switches, wireless access points, routers and firewalls for schools and businesses, plus pre-configured packs. E-Rate friendly. Quotes within 72 hours.' }
  },
  {
    path: 'marketplace/audience',
    loadComponent: () => import('./features/marketplace/audience-detail/audience-detail').then(m => m.AudienceDetail),
    data: { title: 'Audience Packs', description: 'Tiered hardware and peripheral bundles for students, employees, and companies.' }
  },
  {
    path: 'marketplace/solutions',
    loadComponent: () => import('./features/marketplace/solution-detail/solution-detail').then(m => m.SolutionDetail),
    data: { title: 'Solution Packs', description: 'Depth of coverage solutions for security, development, and managed services.' }
  },
  {
    path: 'marketplace/projects',
    loadComponent: () => import('./features/marketplace/projects-detail/projects-detail').then(m => m.ProjectsDetail),
    data: { title: 'Core Projects', description: 'Transformation projects for system upgrades, implementation, and infrastructure overhaul.' }
  },
  {
    path: 'insights',
    loadComponent: () => import('./features/insights/insights.component').then(m => m.InsightsComponent),
    data: { title: 'IT Insights', description: 'Expert articles on network security, budget planning, disaster recovery, and IT procurement for small organizations.' }
  },
  {
    path: 'insights/:slug',
    loadComponent: () => import('./features/insights/insights.component').then(m => m.InsightsComponent),
  },
  {
    path: 'privacy',
    loadComponent: () => import('./features/privacy/privacy.component').then(m => m.PrivacyComponent),
    data: { title: 'Privacy Policy' }
  },
  {
    path: 'terms',
    loadComponent: () => import('./features/terms/terms.component').then(m => m.TermsComponent),
    data: { title: 'Terms of Service' }
  },
  {
    path: '**',
    redirectTo: ''
  }
];
