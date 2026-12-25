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
  headerLogo: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_2.02.43_PM_5487a298.jpeg',
  hero: '/assets/aistudio/1740380638720_d33b703c.jpg',
  about: '/assets/aistudio/IMG_7924_a0474440.jpg',
  process: '/src/assets/images/process_audit_workshop_1796376998424.jpg',
  processVideo: '/assets/aistudio/enkon_audit_briefing_muted.mp4',
  contact: '/assets/aistudio/1740467333070.jpg',
} as const;

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
  objectPosition?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'plant-compliance-briefing',
    src: '/assets/aistudio/WhatsApp_Image_2025-05-08_at_1.37.50_PM_3c98b531.jpeg',
    alt: 'Rohan T. Consultant conducting an on-site ISO compliance and operations briefing with a plant management team',
    caption: 'On-Site Operations & ISO Compliance Briefing',
    tag: 'Plant Advisory',
  },
  {
    id: 'whiteboard-process-mapping',
    src: '/assets/aistudio/IMG-20250131-WA0016_1b55f49b.jpg',
    alt: 'Rohan T. Consultant leading a whiteboard ISO process mapping and documentation workshop with corporate staff',
    caption: 'Whiteboard Process Mapping & System Design',
    tag: 'ISO Workshop',
  },
  {
    id: 'cross-functional-audit-review',
    src: '/assets/aistudio/IMG-20250131-WA0021_4cfdeffd.jpg',
    alt: 'Cross-functional corporate team seated around a conference table during an Enkon ISO audit readiness session',
    caption: 'Cross-Functional Audit Readiness Session',
    tag: 'Internal Audit',
  },
  {
    id: 'client-leadership-group',
    src: '/assets/aistudio/IMG-20250131-WA0024_e0fca069.jpg',
    alt: 'Rohan T. Consultant with client department heads and team members following an ISO training workshop',
    caption: 'Client Leadership & Department Heads Team',
    tag: 'Team Certification',
  },
  {
    id: 'executive-mrm-presentation',
    src: '/assets/aistudio/IMG-20241223-WA0016_f7957a59.jpg',
    alt: 'Rohan T. Consultant delivering an executive ISO management review and business coaching presentation',
    caption: 'Executive Management Review & Business Coaching',
    tag: 'Leadership Coaching',
  },
  {
    id: 'boardroom-briefing',
    src: '/assets/aistudio/1740380638633_86451db1.jpg',
    alt: 'Rohan T. Consultant leading an executive ISO boardroom briefing with a corporate leadership team',
    caption: 'Executive ISO Briefing & Leadership Alignment',
    tag: 'Corporate Training',
  },
  {
    id: 'client-team-group',
    src: '/assets/aistudio/1740467333070.jpg',
    alt: 'Rohan T. Consultant with a client organisation team after an on-site ISO readiness session',
    caption: 'On-Site Client Team Audit Readiness Session',
    tag: 'Client Engagement',
  },
  {
    id: 'one-on-one-review',
    src: '/assets/aistudio/IMG_7924_a0474440.jpg',
    alt: 'One-on-one ISO documentation and compliance review led by Rohan T. Consultant',
    caption: 'One-on-One Documentation & Gap Closure Review',
    tag: 'Lead Audit Support',
  },
  {
    id: 'enterprise-office-team',
    src: '/assets/aistudio/1740467425754_7d6667e7.jpg',
    alt: 'Rohan T. Consultant with a large corporate office team following an ISO readiness and compliance session',
    caption: 'Corporate Team ISO Readiness & Alignment',
    tag: 'Enterprise Team',
    objectPosition: 'object-[50%_55%]',
  },
  {
    id: 'client-operations-group',
    src: '/assets/aistudio/IMG-20250131-WA0015_e233f4c7.jpg',
    alt: 'Rohan T. Consultant posing with a corporate operations and quality management client team',
    caption: 'Client Operations & Quality Team',
    tag: 'Team Advisory',
    objectPosition: 'object-[50%_28%]',
  },
  {
    id: 'warehouse-safety-inspection',
    src: '/assets/aistudio/IMG-20241223-WA0053_0881589b.jpg',
    alt: 'Rohan T. Consultant with warehouse safety supervisors during an ISO 45001 industrial storage inspection',
    caption: 'Warehouse Safety & ISO 45001 Site Inspection',
    tag: 'Warehouse EHS',
    objectPosition: 'object-[50%_32%]',
  },
  {
    id: 'fmcg-product-compliance-review',
    src: '/assets/aistudio/IMG_20241224_162518_769a32f0.jpg',
    alt: 'Rohan T. Consultant leading a boardroom product compliance and documentation review for a consumer goods manufacturer',
    caption: 'FMCG & Product Compliance Boardroom Review',
    tag: 'Product Compliance',
    objectPosition: 'object-center',
  },
  {
    id: 'rd-quality-laboratory-audit',
    src: '/assets/aistudio/IMG_20241224_161938_eda2f1fc.jpg',
    alt: 'Rohan T. Consultant with R&D and personal care quality testing laboratory specialists during a GMP and ISO audit',
    caption: 'R&D & Quality Testing Laboratory Audit',
    tag: 'Lab & GMP Audit',
    objectPosition: 'object-center',
  },
  {
    id: 'logistics-operations-team',
    src: '/assets/aistudio/IMG_20240508_160709_38f3f36c.jpg',
    alt: 'Rohan T. Consultant with a corporate logistics and operations team after an ISO 9001 audit review',
    caption: 'Logistics & Operations Management Team',
    tag: 'ISO 9001 Team',
    objectPosition: 'object-[50%_40%]',
  },
  {
    id: 'cargo-logistics-presentation',
    src: '/assets/aistudio/IMG_20240508_155247_99408505.jpg',
    alt: 'Rohan T. Consultant delivering an ISO process alignment presentation for an air and sea cargo logistics leadership team',
    caption: 'Air & Sea Cargo Logistics ISO Presentation',
    tag: 'Logistics Advisory',
    objectPosition: 'object-center',
  },
  {
    id: 'retail-team-storefront',
    src: '/assets/aistudio/IMG-20240228-WA0052_9560946a.jpg',
    alt: 'Rohan T. Consultant with a large retail operations team outside Bafna Bazar after an on-site consultation',
    caption: 'Retail Operations & Quality Management Team',
    tag: 'Retail Advisory',
    objectPosition: 'object-[50%_40%]',
  },
  {
    id: 'chemical-plant-safety-walk',
    src: '/assets/aistudio/IMG-20241223-WA0054_f88ffc7d.jpg',
    alt: 'Rohan T. Consultant with industrial engineers wearing hard hats in front of chemical storage tanks during a site audit',
    caption: 'Industrial Plant & Chemical Storage Safety Audit',
    tag: 'Plant EHS Audit',
    objectPosition: 'object-[50%_38%]',
  },
  {
    id: 'modern-facility-team',
    src: '/assets/aistudio/IMG-20241223-WA0068_192984c5.jpg',
    alt: 'Rohan T. Consultant posing with uniformed staff inside a manufacturing corporate office after an ISO session',
    caption: 'Corporate Facility & ISO Readiness Team',
    tag: 'Team Certification',
    objectPosition: 'object-[50%_35%]',
  },
  {
    id: 'plant-supervisors-meeting',
    src: '/assets/aistudio/IMG-20241223-WA0081_02134503.jpg',
    alt: 'Rohan T. Consultant with five plant supervisors and managers in a meeting room during an internal audit review',
    caption: 'Plant Supervisors & Audit Review Team',
    tag: 'Internal Audit',
    objectPosition: 'object-[50%_30%]',
  },
  {
    id: 'conference-room-iso-training',
    src: '/assets/aistudio/1000045785_684d1cec.jpg',
    alt: 'Rohan T. Consultant leading an ISO management system training session around a corporate conference table',
    caption: 'Executive ISO Management System Training',
    tag: 'Corporate Training',
    objectPosition: 'object-center',
  },
  {
    id: 'office-workspace-team',
    src: '/assets/aistudio/WhatsApp_Image_2024-03-14_at_4.27.29_PM_13988f3d.jpeg',
    alt: 'Rohan T. Consultant with a ten-member corporate staff team inside a bright office workspace',
    caption: 'Corporate Operations & Compliance Staff Team',
    tag: 'Client Engagement',
    objectPosition: 'object-[50%_28%]',
  },
  {
    id: 'projector-iso-workshop',
    src: '/assets/aistudio/WhatsApp_Image_2024-01-07_at_10.40.10_PM_40ed22c6.jpeg',
    alt: 'Rohan T. Consultant presenting ISO process frameworks on a projector screen to a full boardroom team',
    caption: 'ISO Process Alignment Boardroom Workshop',
    tag: 'ISO Workshop',
    objectPosition: 'object-[50%_35%]',
  },
  {
    id: 'enterprise-large-team-photo',
    src: '/assets/aistudio/1000025611_f28e9a28.jpg',
    alt: 'Large corporate team gathered with Rohan T. Consultant following a company-wide ISO orientation program',
    caption: 'Company-Wide ISO Orientation Program',
    tag: 'Enterprise Team',
    objectPosition: 'object-[50%_45%]',
  },
  {
    id: 'corporate-it-operations-group',
    src: '/assets/aistudio/1000025531_450f408c.jpg',
    alt: 'Rohan T. Consultant standing with an operations and office team between workstations during an ISO review',
    caption: 'Operations & Quality Assurance Office Team',
    tag: 'Team Advisory',
    objectPosition: 'object-[50%_35%]',
  },
  {
    id: 'cosmetic-formulation-lab-audit',
    src: '/assets/aistudio/1000045944_c5635e9f.jpg',
    alt: 'Rohan T. Consultant reviewing cosmetic product samples with a laboratory specialist in protective gear',
    caption: 'Product Quality & Laboratory Compliance Inspection',
    tag: 'Lab & GMP Audit',
    objectPosition: 'object-[50%_32%]',
  },
  {
    id: 'clearfast-documentation-review',
    src: '/assets/aistudio/IMG-20210320-WA0067_944dd38a.jpg',
    alt: 'Rohan T. Consultant reviewing quality management files beside a team member at an office workstation',
    caption: 'Hands-On Documentation & Compliance Review',
    tag: 'Lead Audit Support',
    objectPosition: 'object-[50%_22%]',
  },
  {
    id: 'lab-coat-quality-team',
    src: '/assets/aistudio/WhatsApp_Image_2019-12-13_at_9.24.55_PM__2__58c9036a.jpeg',
    alt: 'Rohan T. Consultant with a quality laboratory team wearing lab coats and hairnets after an inspection',
    caption: 'Quality Testing & Production Lab Team',
    tag: 'GMP Readiness',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'modern-corridor-leadership-team',
    src: '/assets/aistudio/IMG_20241224_154326_fe46a1b6.jpg',
    alt: 'Rohan T. Consultant posing with a corporate department team in a modern office corridor',
    caption: 'Department Heads & Compliance Team',
    tag: 'ISO Consultancy',
    objectPosition: 'object-[50%_30%]',
  },
  {
    id: 'msme-dic-awareness-seminar',
    src: '/assets/aistudio/IMG20191123145156_9f2ec519.jpg',
    alt: 'Rohan T. Consultant addressing business owners and participants from the stage at an awareness seminar hall',
    caption: 'MSME & Industry Compliance Awareness Seminar',
    tag: 'Keynote Session',
    objectPosition: 'object-[50%_25%]',
  },
  {
    id: 'client-team-celebration',
    src: '/assets/aistudio/IMG20190606154443_2c47e331.jpg',
    alt: 'Rohan T. Consultant celebrating certification readiness with a client team at their office reception desk',
    caption: 'Certification Readiness Celebration with Client Team',
    tag: 'Team Success',
    objectPosition: 'object-[50%_30%]',
  },
  {
    id: 'haccp-food-safety-training',
    src: '/assets/aistudio/IMG20181122114300_5af52a08.jpg',
    alt: 'Rohan T. Consultant presenting a HACCP Hazard Analysis and Critical Control Point food safety training slide',
    caption: 'HACCP Food Safety Training Workshop',
    tag: 'HACCP Training',
    objectPosition: 'object-[50%_35%]',
  },
  {
    id: 'iso-clause-6-1-risk-session',
    src: '/assets/aistudio/DSC05030_9c1e8b7b.JPG',
    alt: 'Rohan T. Consultant delivering an ISO Clause 6.1 risk and opportunity management training presentation',
    caption: 'ISO Risk & Opportunity Management Session',
    tag: 'ISO 9001 Training',
    objectPosition: 'object-[50%_30%]',
  },
  {
    id: 'corporate-team-whiteboard-group',
    src: '/assets/aistudio/IMG20181122114623_01_33940135.jpg',
    alt: 'Rohan T. Consultant with a diverse corporate management team standing in a conference room next to a whiteboard',
    caption: 'Corporate Quality & Management Systems Team',
    tag: 'Client Team',
    objectPosition: 'object-[50%_30%]',
  },
  {
    id: 'iso-9001-certificates-boardroom',
    src: '/assets/aistudio/DSC05153_de3a32dc.JPG',
    alt: 'Rohan T. Consultant and client team members proudly holding ISO 9001:2015 training completion certificates',
    caption: 'ISO 9001:2015 Certificate Distribution Ceremony',
    tag: 'Certified Team',
    objectPosition: 'object-[50%_32%]',
  },
  {
    id: 'iso-9001-certificates-corridor',
    src: '/assets/aistudio/DSC05106_d0d8bd99.JPG',
    alt: 'Rohan T. Consultant celebrating with office professionals holding ISO 9001:2015 internal auditor certificates',
    caption: 'ISO 9001:2015 Internal Auditor Certification Team',
    tag: 'Certified Auditors',
    objectPosition: 'object-[50%_30%]',
  },
];

export const ENKON_CONTACT = {
  consultantName: 'Rohan T. Consultant',
  consultantRole: 'Management Consultant, Lead Auditor & Business Coach',
  phoneDisplay: '9833218623',
  phoneHref: 'tel:+919833218623',
  whatsappHref: 'https://wa.me/919833218623',
  email: 'enkoncs@gmail.com',
  emailHref: 'mailto:enkoncs@gmail.com',
  location: 'Mumbai',
  linkedinHref: 'https://www.linkedin.com/in/rohan-t-8ab11670/',
  facebookHref: 'https://www.facebook.com/profile.php?id=100083637536354',
  mapsHref:
    'https://www.google.com/maps/place/ENKON+CONSULTANCY+SERVICES/@19.2414837,72.8579186,16z/data=!4m6!3m5!1s0x3be7b103aaaaaaab:0x3f0bd8ebd8fdf01c!8m2!3d19.2428613!4d72.861781!16s%2Fg%2F1tf801j6?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.96!2d72.861781!3d19.2428613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b103aaaaaaab%3A0x3f0bd8ebd8fdf01c!2sENKON%20CONSULTANCY%20SERVICES!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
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
    step: '1',
    title: 'Initial Gap Analysis',
    duration: 'Week 1',
    summary:
      'Evaluate your current processes, identify compliance gaps and assess certification requirements.',
    deliverables: [
      'Written Gap Assessment Report with priority action plan',
      'Confirmed certification scope and realistic week-by-week schedule',
    ],
    clientRole: '2–3 hours of leadership & department walkthroughs',
  },
  {
    step: '2',
    title: 'Documentation & Planning',
    duration: 'Weeks 2–4',
    summary:
      'Develop the required policies, procedures, manuals and implementation roadmap.',
    deliverables: [
      'Tailored management system manuals, policies, and procedures',
      'Clean operational templates, risk registers, and implementation roadmap',
    ],
    clientRole: 'Review and approve department procedures with process owners',
  },
  {
    step: '3',
    title: 'Implementation & Training',
    duration: 'Weeks 4–7',
    summary:
      'Implement the required standards, train employees and establish compliance practices.',
    deliverables: [
      'Standard awareness and clause-specific employee training sessions',
      'Live rollout checks and compliance practice verification across departments',
    ],
    clientRole: 'Maintain live operational records across departments',
  },
  {
    step: '4',
    title: 'Internal Audit & Certification Audit',
    duration: 'Weeks 7–9',
    summary:
      'Conduct internal assessments, address non-conformities and coordinate the external certification audit.',
    deliverables: [
      'Internal Audit Report, root-cause non-conformity closure, and MRM minutes',
      'External certification body coordination and Stage 1 / Stage 2 audit support',
    ],
    clientRole: 'Close identified non-conformities and host the external certification audit',
  },
  {
    step: '5',
    title: 'Certification & Continued Compliance',
    duration: 'Ongoing',
    summary:
      'Support certificate issuance, verification and ongoing surveillance audit readiness.',
    deliverables: [
      'Certificate issuance verification and official documentation handover',
      'Ongoing compliance support and annual surveillance audit readiness',
    ],
    clientRole: 'Sustain operational records and participate in annual surveillance reviews',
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

export type ServiceCategoryEntry =
  | string
  | {
      name: string;
      description: string;
    };

export interface ServiceCategoryGroup {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  image?: {
    src: string;
    alt: string;
  };
  items: ServiceCategoryEntry[];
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
      'ISO/IEC 27001 Information Security',
    ],
  },
  {
    id: 'product-regulatory',
    number: '02.',
    title: 'Product & Regulatory Certification',
    subtitle: 'National & international product compliance and markings',
    items: [
      {
        name: 'US FDA Compliance',
        description: 'Applicable US regulated product requirements.',
      },
      {
        name: 'G-Mark',
        description: 'Gulf conformity marking for applicable products.',
      },
      {
        name: 'CE Marking',
        description:
          'Confirms that products meet applicable European safety, health and environmental requirements.',
      },
      {
        name: 'RoHS Compliance',
        description:
          'Ensures electrical and electronic products comply with restrictions on hazardous substances.',
      },
      {
        name: 'ATEX Certification',
        description:
          'Ensures equipment meets safety requirements for use in potentially explosive atmospheres.',
      },
      {
        name: 'FCC Certification',
        description:
          'Confirms electronic devices comply with applicable US radio-frequency and electromagnetic emission requirements.',
      },
      {
        name: 'GOST-R Certification',
        description:
          'Russian conformity certification for products meeting applicable national standards and requirements.',
      },
      {
        name: 'BIS / ISI Certification',
        description:
          'Demonstrates that products comply with applicable Indian Standards and quality requirements.',
      },
      {
        name: 'BIS CRS Registration',
        description:
          'Mandatory registration for notified electronic and IT products sold in India.',
      },
      {
        name: 'WPC ETA Approval',
        description:
          'Approval for applicable wireless devices operating in India, including Wi-Fi and Bluetooth products.',
      },
      {
        name: 'Kosher Certification',
        description: 'Confirms food products comply with Jewish dietary requirements.',
      },
      {
        name: 'Halal Certification',
        description:
          'Confirms products comply with applicable Islamic dietary requirements.',
      },
      {
        name: 'HACCP Certification',
        description:
          'Ensures systematic identification and control of food safety hazards.',
      },
      {
        name: 'WHO GMP Certification',
        description:
          'Ensures manufacturing processes follow applicable quality, hygiene and safety practices.',
      },
      {
        name: 'BIFMA Certification',
        description:
          'Demonstrates furniture compliance with applicable safety, durability and performance standards.',
      },
      {
        name: 'BEE Star Label',
        description: 'Energy efficiency labelling.',
      },
      {
        name: 'Ecomark',
        description: 'Environmental-friendly product labelling.',
      },
      {
        name: 'CDSCO Registration',
        description: 'Medical devices, cosmetics and regulated products.',
      },
      {
        name: 'EPR Registration',
        description: 'Extended Producer Responsibility compliance.',
      },
      {
        name: 'PESO Approval',
        description: 'Petroleum, explosives and pressure equipment approvals.',
      },
      {
        name: 'CCOE Approval',
        description: 'Applicable petroleum and explosives safety approvals.',
      },
      {
        name: 'FSSAI',
        description: 'Food product licensing and compliance.',
      },
      {
        name: 'OEKO-TEX Standard 100',
        description: 'Textile product safety.',
      },
    ],
  },
  {
    id: 'trademark-filing',
    number: '03.',
    title: 'Trademark Application Filing',
    subtitle: 'Complete end-to-end brand protection with transparent pricing',
    image: {
      src: '/assets/aistudio/image_fbdf4028.png',
      alt: 'Trademark Symbols — TM Trademark, Registered Trademark (R), and Copyright (C)',
    },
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
  'ISO/IEC 27001 Information Security',
  'US FDA Compliance',
  'G-Mark',
  'CE Marking',
  'RoHS Compliance',
  'ATEX Certification',
  'FCC Certification',
  'GOST-R Certification',
  'BIS / ISI Certification',
  'BIS CRS Registration',
  'WPC ETA Approval',
  'Kosher Certification',
  'Halal Certification',
  'HACCP Certification',
  'WHO GMP Certification',
  'BIFMA Certification',
  'BEE Star Label',
  'Ecomark',
  'CDSCO Registration',
  'EPR Registration',
  'PESO Approval',
  'CCOE Approval',
  'FSSAI',
  'OEKO-TEX Standard 100',
  'Trademark Application Filing',
  'Integrated Management System (Multi-Standard)',
  'Corporate Training & Business Coaching',
] as const;

export interface CertificationPoster {
  id: string;
  src: string;
  title: string;
  alt: string;
}

export const CERTIFICATION_POSTERS: CertificationPoster[] = [
  {
    id: 'saso-iecee-recognition',
    src: '/assets/aistudio/938250661_1154946133969960_1617304128773366789_n_3462a022.jpg',
    title: 'SASO IECEE Recognition Certificate',
    alt: 'ENKON Consultancy Services — SASO IECEE Recognition Certificate, CB-to-SABER step for Saudi Arabia',
  },
  {
    id: 'reach-compliance',
    src: '/assets/aistudio/981973223_1154944457303461_4411009395915976525_n_97c2b1d9.jpg',
    title: 'REACH Compliance (EU)',
    alt: 'ENKON Consultancy Services — REACH Compliance EU chemical obligations, ECHA registration and Only Representative support',
  },
  {
    id: 'bee-star-rating',
    src: '/assets/aistudio/938812976_1154948540636386_8793455399795577312_n_db89805a.jpg',
    title: 'BEE Energy-Efficiency Rating',
    alt: 'ENKON Consultancy Services — Bureau of Energy Efficiency (BEE) Star Label registration support for appliances in India',
  },
  {
    id: 'cpsr-cosmetic-safety',
    src: '/assets/aistudio/981236595_1154940450637195_6938456311098331498_n_26e244a7.jpg',
    title: 'CPSR Cosmetic Safety Report',
    alt: 'ENKON Consultancy Services — Cosmetic Product Safety Report (CPSR) for EU and UK market access and CPNP notification',
  },
  {
    id: 'ce-marking-eu',
    src: '/assets/aistudio/938250680_1154930640638176_7584975298959609290_n_22b3fb80.jpg',
    title: 'CE Marking (EU Conformity)',
    alt: 'ENKON Consultancy Services — CE Marking EU conformity assessment, technical file and Declaration of Conformity support',
  },
  {
    id: 'g-mark-gcc',
    src: '/assets/aistudio/938250597_1154905413974032_2320920673363394392_n_fe50b0f2.jpg',
    title: 'G-Mark (GCC Conformity)',
    alt: 'ENKON Consultancy Services — G-Mark Gulf Conformity certification for selling products across GCC markets',
  },
  {
    id: 'sfda-registration',
    src: '/assets/aistudio/980737356_1154890673975506_4644105189252824864_n_1fc541b6.jpg',
    title: 'SFDA Registration',
    alt: 'ENKON Consultancy Services — Saudi Food & Drug Authority (SFDA) registration for food and cosmetics on GHAD portal',
  },
  {
    id: 'saso-saber-pcoc-scoc',
    src: '/assets/aistudio/938528720_1154887040642536_461244156383905216_n_534f42c8.jpg',
    title: 'SASO & SABER Certification',
    alt: 'ENKON Consultancy Services — SASO and SABER Certification PCoC and SCoC support for exports to Saudi Arabia',
  },
  {
    id: 'fssai-registration-licence',
    src: '/assets/aistudio/936711419_1152662080865032_3817894602847137102_n_5a550ecf.jpg',
    title: 'FSSAI Registration & Licence',
    alt: 'ENKON Consultancy Services — FSSAI Registration and Licence food-business compliance on FoSCoS portal',
  },
  {
    id: 'epr-registration-cpcb',
    src: '/assets/aistudio/938733663_1152655210865719_5532872335601383442_n_4efbb378.jpg',
    title: 'EPR Registration (CPCB)',
    alt: 'ENKON Consultancy Services — EPR Registration for Plastic, E-Waste, Battery and more with CPCB',
  },
  {
    id: 'tec-mtcte-certification',
    src: '/assets/aistudio/980793576_1152653227532584_2856468678998185361_n_dd896118.jpg',
    title: 'TEC / MTCTE Certification',
    alt: 'ENKON Consultancy Services — TEC MTCTE Telecom Equipment Approval in India',
  },
  {
    id: 'peso-approval',
    src: '/assets/aistudio/938503501_1152650774199496_2587608157919813096_n_2211270a.jpg',
    title: 'PESO Approval',
    alt: 'ENKON Consultancy Services — PESO Approval for explosives, gas and pressure equipment in India',
  },
  {
    id: 'bis-crs-registration',
    src: '/assets/aistudio/938402608_1152631257534781_5096602312479398618_n_307726c1.jpg',
    title: 'BIS CRS Registration',
    alt: 'ENKON Consultancy Services — BIS CRS Registration for electronics and IT products in India',
  },
  {
    id: 'isi-mark-certification',
    src: '/assets/aistudio/937399950_1151695694295004_8128098940404231124_n_a8c139d2.jpg',
    title: 'ISI Mark Certification',
    alt: 'ENKON Consultancy Services — ISI Mark Certification under BIS Scheme I for Indian manufacturers',
  },
  {
    id: 'gmp-certification',
    src: '/assets/aistudio/936173335_1151255181005722_262509233802689066_n_447cd86d.jpg',
    title: 'GMP Certification',
    alt: 'ENKON Consultancy Services — Good Manufacturing Practice (GMP) certification for pharma, cosmetics and food',
  },
  {
    id: 'eia-eic-health-certificate-guide',
    src: '/assets/aistudio/937565618_1151252761005964_2304999486289104025_n_1a94b7ed.jpg',
    title: 'EIA / EIC Health Certificate Guide',
    alt: 'ENKON Consultancy Services — EIA and EIC Health Certificate guide for food exports and EU listing',
  },
  {
    id: 'eia-eic-support-process',
    src: '/assets/aistudio/936121890_1151250424339531_2438140920024924599_n_1baf9f85.jpg',
    title: 'EIA / EIC Support Process',
    alt: 'ENKON Consultancy Services — 5-step EIA and EIC Health Certificate support process for food exporters',
  },
  {
    id: 'cdsco-registration',
    src: '/assets/aistudio/936173246_1151233197674587_3238473949044413826_n_0065f628.jpg',
    title: 'CDSCO Registration',
    alt: 'ENKON Consultancy Services — CDSCO Registration for drugs, cosmetics and medical devices on SUGAM portal',
  },
  {
    id: 'trademark-registration',
    src: '/assets/aistudio/938778656_1151230121008228_2749908176191748233_n_df82f5a4.jpg',
    title: 'Trademark Registration',
    alt: 'ENKON Consultancy Services — End-to-end Trademark Registration and brand protection services',
  },
  {
    id: 'sedex-smeta-audit',
    src: '/assets/aistudio/937459719_1150306484433925_372862223968011876_n_94daa219.jpg',
    title: 'Sedex / SMETA Ethical Audit',
    alt: 'ENKON Consultancy Services — Sedex and 2-Pillar or 4-Pillar SMETA ethical audit readiness support',
  },
  {
    id: 'make-in-india-compliance',
    src: '/assets/aistudio/934422808_1149648257833081_52332974929617556_n_b17f2ad7.jpg',
    title: 'Make in India Compliance Support',
    alt: 'ENKON Consultancy Services — Make in India manufacturing approvals and regulatory compliance support',
  },
  {
    id: 'lmpc-registration',
    src: '/assets/aistudio/937842264_1152646464199927_1399967436615882863_n_af7cb1c1.jpg',
    title: 'LMPC Registration',
    alt: 'ENKON Consultancy Services — Legal Metrology Packaged Commodities (LMPC) registration compliance',
  },
  {
    id: 'bis-fmcs-certification',
    src: '/assets/aistudio/981169656_1152637064200867_7693043425701612687_n_1815e53c.jpg',
    title: 'BIS FMCS Certification',
    alt: 'ENKON Consultancy Services — BIS FMCS ISI certification for foreign manufacturers exporting to India',
  },
  {
    id: 'bis-hallmark-huid',
    src: '/assets/aistudio/937648086_1149630741168166_2803935970327029663_n_1f9548b9.jpg',
    title: 'BIS Hallmark & HUID Registration',
    alt: 'ENKON Consultancy Services — BIS Hallmark gold hallmarking and jeweller registration with HUID compliance',
  },
  {
    id: 'wpc-eta-approval',
    src: '/assets/aistudio/938387389_1152642400867000_7532838973908097817_n_0f65d6ec.jpg',
    title: 'WPC ETA Approval',
    alt: 'ENKON Consultancy Services — WPC ETA wireless and RF equipment approval on SARAL Sanchar portal',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const MUMBAI_FAQS: FaqItem[] = [
  {
    id: 'why-enkon-mumbai',
    question: 'Why choose Enkon Consultancy Services as your ISO consultant in Mumbai?',
    answer:
      'Enkon Consultancy Services has over 10 years of experience supporting 800+ organizations across Mumbai and India. Led by Rohan T. Consultant (Management Consultant, Lead Auditor & Business Coach), we handle gap analysis, practical documentation, staff training, internal audits, and certification audit coordination end to end.',
  },
  {
    id: 'iso-standards-supported',
    question: 'Which ISO standards do you provide consultancy for in Mumbai?',
    answer:
      'We provide consultancy, auditing, and certification support for ISO 9001:2015 (Quality), ISO 14001:2015 (Environmental), ISO 45001:2018 (Occupational Health & Safety), ISO/IEC 27001:2022 (Information Security), ISO 22000 & HACCP (Food Safety), and integrated multi-standard management systems.',
  },
  {
    id: 'iso-timeline',
    question: 'How long does ISO certification typically take?',
    answer:
      'Depending on your team size and standard, most organizations complete implementation and audit readiness in 6 to 14 weeks—typically 6–10 weeks for ISO 9001, 8–12 weeks for ISO 14001, 45001, or 22000, and 10–14 weeks for ISO/IEC 27001.',
  },
  {
    id: 'consultancy-scope',
    question: 'What is included in your ISO consultancy support?',
    answer:
      'Our end-to-end scope covers initial gap analysis, tailored policies and SOPs, employee awareness and internal auditor training, internal audits, management review support, corrective action closure, Stage 1 and Stage 2 external audit coordination, and ongoing surveillance readiness.',
  },
  {
    id: 'product-certifications-trademark',
    question: 'Do you also handle product certifications and Trademark filing in Mumbai?',
    answer:
      'Yes. Beyond ISO standards, Enkon supports product and regulatory approvals including BIS/ISI, BIS CRS, WPC ETA, CE Marking, RoHS, US FDA, G-Mark, FSSAI, CDSCO, EPR, PESO, CCOE, BEE Star Label, HACCP, WHO GMP, and complete Trademark application filing, objection replies, and hearings.',
  },
  {
    id: 'areas-served',
    question: 'Which locations around Mumbai and India do you serve?',
    answer:
      'Based in Mumbai, we work on-site and remotely with businesses across Mumbai, Thane, Navi Mumbai, Maharashtra, and industrial hubs throughout India.',
  },
];
