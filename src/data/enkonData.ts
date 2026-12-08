export type ServiceCategory = 'all' | 'standards' | 'auditing' | 'coaching';

export interface ServiceItem {
  id: string;
  number: string;
  code: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  timeline: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
  featured?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  clientRole: string;
}

export interface ClientOutcome {
  id: string;
  metric: string;
  timeframe: string;
  sector: string;
  organisation: string;
  quote: string;
  author: string;
  role: string;
}

export const ENKON_IMAGES = {
  logo: '/assets/aistudio/WhatsApp_Image_2026-07-10_at_3.10.30_PM_860c01ed.jpeg',
  hero: '/assets/aistudio/1740380638720_d33b703c.jpg',
  about: '/assets/aistudio/IMG_7924_a0474440.jpg',
  process: '/src/assets/images/process_audit_workshop_1796376998424.jpg',
  processVideo: '/assets/aistudio/enkon_audit_briefing_muted.mp4',
  contact: '/assets/aistudio/1740467333070_e9d3eac7.jpg', 
} as const;

export const ENKON_CONTACT = {
  consultantName: 'Rohan T. Consultant',
  consultantRole: 'Management Consultant, Lead Auditor & Business Coach',
  phoneDisplay: '9833218623',
  phoneHref: 'tel:+919833218623',
  whatsappHref: 'https://wa.me/919833218623',
  email: 'enkoncs@gmail.com',
  emailHref: 'mailto:enkoncs@gmail.com',
} as const;

export const HERO_METRICS = [
  {
    value: '800+',
    label: 'Organizations Served Across India',
  },
  {
    value: '10 Years',
    label: 'Business Management & ISO Consultancy',
  },
  {
    value: 'All ISO Standards',
    label: '9001 · 14001 · 45001 · 27001 · 22000',
  },
  {
    value: 'End-to-End',
    label: 'Consultancy, Documentation & Growth',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'iso-9001',
    number: '01.',
    code: 'ISO 9001:2015',
    title: 'Quality Management System (QMS)',
    category: 'standards',
    categoryLabel: 'ISO Certification',
    timeline: '6–10 weeks',
    summary:
      'Build a practical quality system that standardises delivery, reduces rework, and qualifies your organisation for enterprise tenders and export contracts.',
    deliverables: [
      'Context of the organisation, quality policy, and measurable process KPIs',
      'Lean SOPs, risk register, and operational control checklists mapped to actual workflows',
      'Internal audit execution, corrective action closure, and management review pack',
      'End-to-end representation during accredited Stage 1 and Stage 2 certification audits',
    ],
    idealFor: 'Manufacturing units, engineering firms, EPC contractors, laboratories, and B2B service providers.',
    featured: true,
  },
  {
    id: 'iso-14001',
    number: '02.',
    code: 'ISO 14001:2015',
    title: 'Environmental Management (EMS)',
    category: 'standards',
    categoryLabel: 'ISO Certification',
    timeline: '8–12 weeks',
    summary:
      'Identify environmental aspects, maintain statutory pollution-control compliance, and lower waste and utility overheads with a structured EMS.',
    deliverables: [
      'Aspect-impact register across production, storage, and facility utilities',
      'Legal compliance evaluation matrix aligned with state and central norms',
      'Emergency preparedness drills and waste-handling documentation',
      'Pre-certification audit and non-conformity closure support',
    ],
    idealFor: 'Industrial facilities, chemical processors, packaging units, and logistics centres.',
  },
  {
    id: 'iso-45001',
    number: '03.',
    code: 'ISO 45001:2018',
    title: 'Occupational Health & Safety (OHSMS)',
    category: 'standards',
    categoryLabel: 'ISO Certification',
    timeline: '8–12 weeks',
    summary:
      'Protect shop-floor and field personnel through structured hazard identification, risk mitigation, and visible safety leadership.',
    deliverables: [
      'Hazard Identification and Risk Assessment (HIRA) tailored to plant and site activities',
      'Permit-to-work, PPE controls, and incident investigation workflows',
      'Worker consultation sessions and supervisor safety inductions',
      'Integrated management alignment with ISO 9001 and ISO 14001',
    ],
    idealFor: 'Construction contractors, fabrication workshops, warehouses, and utility operators.',
  },
  {
    id: 'iso-27001',
    number: '04.',
    code: 'ISO 27001:2022',
    title: 'Information Security (ISMS)',
    category: 'standards',
    categoryLabel: 'ISO Certification',
    timeline: '10–14 weeks',
    summary:
      'Safeguard client data, cloud assets, and internal IP with an updated ISO 27001:2022 Annex A control framework that satisfies enterprise vendor security reviews.',
    deliverables: [
      'Asset inventory, information security risk assessment, and Statement of Applicability (SoA)',
      'Access control, incident response, and business continuity policies',
      'Gap remediation coaching with IT and operations stakeholders',
      'Mock audit readiness review ahead of external certification',
    ],
    idealFor: 'IT services, SaaS teams, BPOs, financial advisors, and data-handling businesses.',
  },
  {
    id: 'iso-22000',
    number: '05.',
    code: 'ISO 22000 & HACCP',
    title: 'Food Safety Management (FSMS)',
    category: 'standards',
    categoryLabel: 'ISO Certification',
    timeline: '8–12 weeks',
    summary:
      'Establish end-to-end food safety controls from raw material receipt through storage, processing, and distribution.',
    deliverables: [
      'Prerequisite Programmes (PRPs), HACCP plan, and Critical Control Point (CCP) monitoring',
      'Traceability, allergen control, and recall simulation procedures',
      'Hygiene training for production, cold-chain, and packaging staff',
      'Audit preparation for FSSAI-aligned and accredited certification bodies',
    ],
    idealFor: 'Food processors, commercial kitchens, beverage bottlers, and agri-supply chains.',
  },
  {
    id: 'auditing-coaching',
    number: '06.',
    code: 'Audits & Coaching',
    title: 'Lead Audits, Corporate Training & Business Coaching',
    category: 'coaching',
    categoryLabel: 'Auditing & Business Coaching',
    timeline: 'Ongoing or project-based',
    summary:
      'Move beyond compliance certificates with independent internal audits, ISO awareness workshops, and one-on-one operational coaching for founders and department heads.',
    deliverables: [
      'Third-party supplier audits and independent pre-surveillance gap checks',
      'Interactive ISO Internal Auditor training and process-owner workshops',
      'Weekly or monthly business coaching on delegation, KPIs, and margin improvement',
      'Surveillance and recertification maintenance retainers',
    ],
    idealFor: 'Growing SMEs, family-run enterprises, and certified companies preparing for annual surveillance audits.',
    featured: true,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Scope Review & Gap Analysis',
    duration: 'Week 1',
    summary:
      'We inspect your existing operations, customer requirements, and statutory obligations to define the exact certification scope and identify every clause gap.',
    deliverables: [
      'Written Gap Assessment Report with priority action plan',
      'Confirmed certification scope and realistic week-by-week schedule',
    ],
    clientRole: '2–3 hours of leadership & department walkthroughs',
  },
  {
    step: '02',
    title: 'Lean Documentation & System Design',
    duration: 'Weeks 2–4',
    summary:
      'Instead of handing over generic binders nobody reads, we build concise SOPs, forms, and registers aligned with the exact language and tools your staff already use.',
    deliverables: [
      'Tailored Quality / EHS / ISMS Manual, policies, and objectives',
      'Clean operational templates, risk registers, and process flowcharts',
    ],
    clientRole: 'Review and approve department procedures with process owners',
  },
  {
    step: '03',
    title: 'Implementation & Team Training',
    duration: 'Weeks 4–7',
    summary:
      'We coach department heads and supervisors through daily record keeping, awareness sessions, and practical process controls so the system works without friction.',
    deliverables: [
      'ISO awareness and clause-specific training sessions for staff',
      'Live rollout checks across production, sales, HR, and procurement',
    ],
    clientRole: 'Maintain live operational records across departments',
  },
  {
    step: '04',
    title: 'Internal Audit & Management Review',
    duration: 'Weeks 7–8',
    summary:
      'Before an accredited registrar ever arrives, we run a rigorous mock internal audit, verify root-cause closure of findings, and chair your formal Management Review Meeting.',
    deliverables: [
      'Complete Internal Audit Report & Non-Conformity closure evidence',
      'Signed Management Review Meeting (MRM) minutes & KPI dashboard',
    ],
    clientRole: 'Close identified gaps and attend leadership review meeting',
  },
  {
    step: '05',
    title: 'Stage 1 & Stage 2 Certification Support',
    duration: 'Weeks 8–10',
    summary:
      'We coordinate with your chosen accredited certification body, prepare your team for auditor interviews, and remain on hand until your ISO certificate is formally issued.',
    deliverables: [
      'Certification body coordination and audit-day readiness briefing',
      'Immediate support on any audit observations through certificate issuance',
    ],
    clientRole: 'Host Stage 1 documentation review and Stage 2 on-site audit',
  },
];

export const CLIENT_OUTCOMES: ClientOutcome[] = [
  {
    id: 'precision-mfg',
    metric: '0 Major NCRs',
    timeframe: 'Certified in 8 Weeks',
    sector: 'Precision Engineering · ISO 9001:2015',
    organisation: 'Kabra Precision Components Pvt. Ltd.',
    quote:
      'Before working with Enkon, our inspection records sat in scattered spreadsheets and delayed OEM vendor approvals. Rohan redesigned our SOPs around how our floor actually runs, trained every shift lead, and guided us through Stage 2 with zero non-conformities.',
    author: 'Vikram Deshmukh',
    role: 'Director of Operations',
  },
  {
    id: 'integrated-logistics',
    metric: '3 Hubs Unified',
    timeframe: 'Completed in 11 Weeks',
    sector: 'Warehousing & Logistics · ISO 9001 & 45001',
    organisation: 'Sagarline Logistics & Distribution',
    quote:
      'We needed an integrated quality and workplace safety system across three regional depots to bid on multinational contracts. Enkon cut duplicate paperwork in half and stayed involved past certification with quarterly internal audit coaching.',
    author: 'Meera Kulkarni',
    role: 'Head of Compliance & EHS',
  },
];

export const INDUSTRIES_SERVED = [
  'Precision Manufacturing',
  'Engineering & Fabrication',
  'IT & Software Services',
  'Logistics & Warehousing',
  'Construction & EPC',
  'Food Processing & Cold Chain',
  'Healthcare & Laboratories',
  'Corporate & Financial Services',
] as const;

export interface ServiceCategoryGroup {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const SERVICE_CATEGORIES: ServiceCategoryGroup[] = [
  {
    id: 'management-systems',
    number: '01.',
    title: 'Management Systems',
    subtitle: 'International ISO & process excellence standards',
    items: [
      'ISO 9001 Quality Management',
      'ISO 14001 Environmental',
      'ISO 45001 Health & Safety',
      'ISO 22000 Food Safety',
      'ISO/IEC 27001 Information Security',
      'HACCP Food Safety',
      'Six Sigma Certification',
    ],
  },
  {
    id: 'product-regulatory',
    number: '02.',
    title: 'Product & Regulatory Certification',
    subtitle: 'National & international product compliance and markings',
    items: [
      'ATEX Certification',
      'BIS CRS Registration',
      'CE / UL Marking',
      'ISI Mark Certification',
      'ROHS Product Certification',
    ],
  },
  {
    id: 'food-pharma-healthcare',
    number: '03.',
    title: 'Food, Pharma & Healthcare',
    subtitle: 'Statutory licensing & specialised compliance certifications',
    items: [
      'CDSCO Medical Device Import License',
      'Drug License',
      'FSSAI License',
      'HALAL Certification',
      'KOSHER Certification',
    ],
  },
  {
    id: 'trademark-filing',
    number: '04.',
    title: 'Trademark Application Filing',
    subtitle: 'Complete end-to-end brand protection with transparent pricing',
    items: [
      'Expert TM Search Report',
      'Free Class Search',
      'Free Consultation Until You Get TM Mark',
      'Drafting & Filing by TM Expert',
      'Use ™ Next to Your Brand',
      'Trademark Objection Reply',
      'Trademark Hearing',
      'Call, Chat, Email Support',
      'Excluding Govt. Fee',
      'No Hidden Charges',
    ],
  },
];

export const CONSULTATION_STANDARDS = [
  'ISO 9001 Quality Management',
  'ISO 14001 Environmental',
  'ISO 45001 Health & Safety',
  'ISO 22000 Food Safety',
  'ISO/IEC 27001 Information Security',
  'HACCP Food Safety',
  'Six Sigma Certification',
  'ATEX Certification',
  'BIS CRS Registration',
  'CE / UL Marking',
  'ISI Mark Certification',
  'ROHS Product Certification',
  'CDSCO Medical Device Import License',
  'Drug License',
  'FSSAI License',
  'HALAL Certification',
  'KOSHER Certification',
  'Trademark Application Filing',
  'Integrated Management System (Multi-Standard)',
  'Corporate Training & Business Coaching',
] as const;
