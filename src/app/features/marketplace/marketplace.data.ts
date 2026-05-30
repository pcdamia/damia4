export interface TierData {
  id: string;
  name: string;
  sub: string;
  price: string;
  isPopular?: boolean;
  rows: { cat: string; val: string }[];
}

export interface MemberData {
  id: string;
  name: string;
  lead: string;
  tiers: TierData[];
}

export interface ProjectPhase {
  title: string;
}

export interface ProjectData {
  id: string;
  name: string;
  lead: string;
  phases: ProjectPhase[];
  deliverables: string[];
}

export const AUDIENCE_DATA: MemberData[] = [
  {
    id: 'students',
    name: 'Students',
    lead: '1:1 device programs, E-Rate eligible. (Priced per student · Save ~15%)',
    tiers: [
      {
        id: 'students-essentials',
        name: 'Essentials',
        sub: 'Per student',
        price: 'Quote Only',
        rows: [
          { cat: 'Device', val: 'Chromebook' },
          { cat: 'Power', val: 'Charger + case' }
        ]
      },
      {
        id: 'students-classroom',
        name: 'Classroom',
        sub: 'Most popular',
        price: 'Quote Only',
        isPopular: true,
        rows: [
          { cat: 'Device', val: 'Chromebook / laptop' },
          { cat: 'Power', val: 'Charger + case + USB-C' },
          { cat: 'Extras', val: 'Cart charging integration' }
        ]
      },
      {
        id: 'students-campus',
        name: 'Campus',
        sub: 'Premium / 1:1',
        price: 'Quote Only',
        rows: [
          { cat: 'Device', val: 'Premium laptop + tablet' },
          { cat: 'Power', val: 'Full kit + stylus' },
          { cat: 'Extras', val: 'Privacy screen + headset' }
        ]
      }
    ]
  },
  {
    id: 'employees',
    name: 'Employees',
    lead: 'Per-seat office setup. (Priced per seat)',
    tiers: [
      {
        id: 'emp-employee',
        name: 'Employee',
        sub: 'Essentials',
        price: 'Quote Only',
        rows: [
          { cat: 'Compute', val: 'Chromebook / entry laptop' },
          { cat: 'Display', val: 'Single monitor' },
          { cat: 'Peripherals', val: 'Wireless mouse + kbd + charger' },
          { cat: 'Desk', val: 'Steno/legal pad + pen' }
        ]
      },
      {
        id: 'emp-management',
        name: 'Management',
        sub: 'Most popular',
        price: 'Quote Only',
        isPopular: true,
        rows: [
          { cat: 'Compute', val: 'Business laptop' },
          { cat: 'Display', val: 'Dual + privacy screen' },
          { cat: 'Peripherals', val: 'Wireless set + dock + cables' },
          { cat: 'Voice', val: 'IP phone' }
        ]
      },
      {
        id: 'emp-executive',
        name: 'Executive',
        sub: 'Premium',
        price: 'Quote Only',
        rows: [
          { cat: 'Compute', val: 'Premium laptop + tablet' },
          { cat: 'Display', val: 'Dual large + privacy screen' },
          { cat: 'Peripherals', val: 'Premium wireless + full cable kit' },
          { cat: 'Extras', val: 'IP phone + printer + stationery' }
        ]
      }
    ]
  },
  {
    id: 'companies',
    name: 'Companies',
    lead: 'Per office / network, by headcount.',
    tiers: [
      {
        id: 'comp-business',
        name: 'Business',
        sub: '~5–15 people',
        price: 'Quote Only',
        rows: [
          { cat: 'Network', val: 'Router + 1 switch + 2 WAPs' },
          { cat: 'Compute', val: 'Mini-PC/NAS opt' },
          { cat: 'Security', val: '1–2 cameras' },
          { cat: 'Cabling', val: 'Network cabling' }
        ]
      },
      {
        id: 'comp-company',
        name: 'Company',
        sub: 'Most popular · ~15–50',
        price: 'Quote Only',
        isPopular: true,
        rows: [
          { cat: 'Network', val: 'Multi-switch + full WAPs' },
          { cat: 'Compute', val: 'On-prem server + cache' },
          { cat: 'Security', val: 'Multi-camera + NVR' },
          { cat: 'Voice', val: 'IP phones + structured cabling' }
        ]
      },
      {
        id: 'comp-enterprise',
        name: 'Enterprise',
        sub: 'Multi-site',
        price: 'Quote Only',
        rows: [
          { cat: 'Network', val: 'Switch stack + WAP mesh' },
          { cat: 'Compute', val: 'Redundant servers + cache' },
          { cat: 'Security', val: 'Full NVR' },
          { cat: 'Service', val: 'IP phone fleet + managed SLA' }
        ]
      }
    ]
  }
];

export const SOLUTION_DATA: MemberData[] = [
  {
    id: 'security',
    name: 'Security',
    lead: 'Tiered by depth of coverage. Attach to any audience.',
    tiers: [
      {
        id: 'sec-essential',
        name: 'Essential',
        sub: 'Monthly',
        price: 'Quote Only',
        rows: [
          { cat: 'Endpoint', val: 'Bitdefender' },
          { cat: 'Backup', val: 'Scheduled' }
        ]
      },
      {
        id: 'sec-advanced',
        name: 'Advanced',
        sub: 'Most popular',
        price: 'Quote Only',
        isPopular: true,
        rows: [
          { cat: 'Endpoint', val: 'Bitdefender' },
          { cat: 'Surveillance', val: 'Camera + NVR' },
          { cat: 'Recovery', val: 'Disaster recovery' }
        ]
      },
      {
        id: 'sec-complete',
        name: 'Complete',
        sub: 'Monthly',
        price: 'Quote Only',
        rows: [
          { cat: 'Surveillance', val: 'Multi-camera + NVR' },
          { cat: 'Access', val: 'Smart locks + Lock-n-Charge' },
          { cat: 'Recovery', val: 'DR + 24/7 monitoring' }
        ]
      }
    ]
  },
  {
    id: 'development',
    name: 'Development',
    lead: 'Web, apps, and intelligent agents.',
    tiers: [
      {
        id: 'dev-launch',
        name: 'Launch',
        sub: 'Per project',
        price: 'Quote Only',
        rows: [
          { cat: 'Build', val: 'Web design' },
          { cat: 'Hosting', val: 'Managed' },
          { cat: 'Care', val: 'Maintenance' }
        ]
      },
      {
        id: 'dev-custom',
        name: 'Custom',
        sub: 'Most popular',
        price: 'Quote Only',
        isPopular: true,
        rows: [
          { cat: 'Build', val: 'Custom app' },
          { cat: 'Hosting', val: 'Managed' },
          { cat: 'Care', val: 'Maintenance + support' }
        ]
      },
      {
        id: 'dev-intelligent',
        name: 'Intelligent',
        sub: 'Per project',
        price: 'Quote Only',
        rows: [
          { cat: 'Build', val: 'Custom AI agent' },
          { cat: 'Integrate', val: 'AI integration' },
          { cat: 'Care', val: 'Maintenance + iteration' }
        ]
      }
    ]
  },
  {
    id: 'services',
    name: 'Services',
    lead: 'Managed IT + cloud operations.',
    tiers: [
      {
        id: 'svc-essential',
        name: 'Essential',
        sub: 'Monthly',
        price: 'Quote Only',
        rows: [
          { cat: 'Support', val: 'Help desk' },
          { cat: 'Network', val: 'Monitoring' },
          { cat: 'Backup', val: 'Scheduled' }
        ]
      },
      {
        id: 'svc-managed',
        name: 'Managed',
        sub: 'Most popular',
        price: 'Quote Only',
        isPopular: true,
        rows: [
          { cat: 'Support', val: 'Managed IT' },
          { cat: 'Cloud', val: 'Cloud management' },
          { cat: 'Recovery', val: 'Backup + DR' }
        ]
      },
      {
        id: 'svc-complete',
        name: 'Complete',
        sub: 'Monthly',
        price: 'Quote Only',
        rows: [
          { cat: 'Support', val: 'Full managed IT' },
          { cat: 'Automation', val: 'Automation + AI' },
          { cat: 'Service', val: 'Multi-cloud + DR + SLA' }
        ]
      }
    ]
  }
];

export const PROJECTS_DATA: ProjectData[] = [
  {
    id: 'upgrade',
    name: 'Upgrade',
    lead: 'A working setup that needs targeted improvement.',
    phases: [
      { title: 'Audit current state' },
      { title: 'Identify gaps & risks' },
      { title: 'Upgrade target components' },
      { title: 'Validate & document' }
    ],
    deliverables: [
      'Assessment summary',
      'Upgraded components',
      'Low-downtime cutover'
    ]
  },
  {
    id: 'implementation',
    name: 'Implementation',
    lead: 'A net-new build — new office, school wing, or system.',
    phases: [
      { title: 'Design the system' },
      { title: 'Procure hardware' },
      { title: 'Deploy & configure' },
      { title: 'Handoff & train' }
    ],
    deliverables: [
      'System design',
      'Installed infrastructure',
      'Docs + team training'
    ]
  },
  {
    id: 'overhaul',
    name: 'Overhaul',
    lead: 'Aging or end-of-life infrastructure needing full modernization.',
    phases: [
      { title: 'Full assessment' },
      { title: 'Redesign architecture' },
      { title: 'Migrate systems' },
      { title: 'Decommission legacy' }
    ],
    deliverables: [
      'Modernization roadmap',
      'Migrated systems',
      'Retired legacy + new baseline'
    ]
  }
];
