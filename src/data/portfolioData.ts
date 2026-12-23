export type EvolutionLensKey = 'engineer' | 'operator' | 'consultant';

export interface EvolutionLensData {
  key: EvolutionLensKey;
  tabLabel: string;
  title: string;
  hub: string;
  hubSub: string;
  nodes: [
    { title: string; sub: string },
    { title: string; sub: string },
    { title: string; sub: string },
    { title: string; sub: string },
  ];
  stroke: string;
  caption: string;
}

export const EVOLUTION_LENSES: Record<EvolutionLensKey, EvolutionLensData> = {
  engineer: {
    key: 'engineer',
    tabLabel: '01 Engineer',
    title: '01 — The Engineer',
    hub: 'CORE RUNTIME',
    hubSub: 'Systems & APIs',
    nodes: [
      { title: 'CLIENT / UI', sub: 'Flutter & Interfaces' },
      { title: 'DATA LAYER', sub: 'SQL & Ledger' },
      { title: 'SMART LOGIC', sub: 'Contracts & Rules' },
      { title: 'ACCESS CONTROL', sub: 'Security & Integrity' },
    ],
    stroke: '#7995C6',
    caption:
      'A foundation in Computer Science and Engineering: software architecture, databases, REST APIs, and technical problem-solving.',
  },
  operator: {
    key: 'operator',
    tabLabel: '02 Operator',
    title: '02 — The Operator & Strategist',
    hub: 'COORDINATION HUB',
    hubSub: 'IIM Rohtak Ops',
    nodes: [
      { title: 'RECRUITERS', sub: '210+ Engagements' },
      { title: 'STUDENTS', sub: '630+ Cohort' },
      { title: 'DRIVES', sub: '100+ Processes' },
      { title: 'CORPORATES', sub: '50+ Campus Visits' },
    ],
    stroke: '#D7B982',
    caption:
      'Exposure to complex stakeholder coordination, placement operations, sponsorship acquisition, and management execution.',
  },
  consultant: {
    key: 'consultant',
    tabLabel: '03 Consultant',
    title: '03 — The Technology Consultant',
    hub: 'VALUE CREATION',
    hubSub: 'Tech × Business',
    nodes: [
      { title: 'ARCHITECTURE', sub: 'Scalable Systems' },
      { title: 'DECISIONS', sub: 'Data & Strategy' },
      { title: 'PEOPLE', sub: 'Stakeholder Alignment' },
      { title: 'TRANSFORMATION', sub: 'Measurable Impact' },
    ],
    stroke: '#FF683D',
    caption:
      'The convergence of engineering rigor, business clarity, and human problem-solving.',
  },
};

export type OpsClusterKey = 'recruiters' | 'students' | 'drives' | 'corporate';

export interface OpsCluster {
  id: OpsClusterKey;
  kicker: string;
  metric: string;
  metricLabel: string;
  highlightLabel: string;
  canvasLabel: string;
  nodeCount: number;
  color: string;
  accentTextClass: string;
  desc: string;
}

export const OPS_CLUSTERS: OpsCluster[] = [
  {
    id: 'recruiters',
    kicker: 'RECRUITERS',
    metric: '210+',
    metricLabel: 'Recruiter Engagements',
    highlightLabel: 'HIGHLIGHT: RECRUITER ENGAGEMENTS (210+)',
    canvasLabel: 'RECRUITERS',
    nodeCount: 16,
    color: '#FF683D',
    accentTextClass: 'text-dark-primary',
    desc: 'Coordinating outreach, scheduling, and institutional alignment across 210+ recruiter engagements while maintaining communication between corporate teams and campus operations.',
  },
  {
    id: 'students',
    kicker: 'STUDENTS',
    metric: '630+',
    metricLabel: 'Students Coordinated',
    highlightLabel: 'HIGHLIGHT: STUDENT COHORT (630+)',
    canvasLabel: 'STUDENTS',
    nodeCount: 22,
    color: '#7995C6',
    accentTextClass: 'text-dark-secondary',
    desc: 'Supporting 630+ students through structured preparation, communication workflows, and transparent placement process coordination.',
  },
  {
    id: 'drives',
    kicker: 'PLACEMENT OPERATIONS',
    metric: '100+',
    metricLabel: 'Recruitment Drives',
    highlightLabel: 'HIGHLIGHT: RECRUITMENT DRIVES (100+)',
    canvasLabel: 'OPERATIONS',
    nodeCount: 14,
    color: '#D7B982',
    accentTextClass: 'text-dark-tertiary',
    desc: 'Orchestrating 100+ sequential recruitment drives involving multi-round assessments, interview logistics, and real-time stakeholder updates.',
  },
  {
    id: 'corporate',
    kicker: 'CORPORATE RELATIONSHIPS',
    metric: '50+',
    metricLabel: 'Corporate Visits',
    highlightLabel: 'HIGHLIGHT: CORPORATE VISITS (50+)',
    canvasLabel: 'CORPORATE',
    nodeCount: 12,
    color: '#F7F7F4',
    accentTextClass: 'text-dark-on-surface-bright',
    desc: 'Managing 50+ on-campus corporate visits and hospitality alongside core team sponsorship acquisition initiatives.',
  },
];

export type DignityStageKey = 'ui' | 'modules' | 'apis' | 'backend';

export interface DignityStage {
  key: DignityStageKey;
  num: string;
  label: string;
  tag: string;
  text: string;
}

export const DIGNITY_STAGES: DignityStage[] = [
  {
    key: 'ui',
    num: '01',
    label: 'User Interface',
    tag: 'STAGE 01 · USER INTERFACE',
    text: 'Responsive mobile views built in Flutter, translating stakeholder workflows into clean, accessible screens with consistent state feedback.',
  },
  {
    key: 'modules',
    num: '02',
    label: 'Flutter Modules',
    tag: 'STAGE 02 · FLUTTER MODULES',
    text: 'Scalable, maintainable Dart modules separating presentation widgets from state and service orchestration.',
  },
  {
    key: 'apis',
    num: '03',
    label: 'REST APIs',
    tag: 'STAGE 03 · REST APIs',
    text: 'Structured HTTP request/response integration with error handling, payload parsing, and asynchronous state updates.',
  },
  {
    key: 'backend',
    num: '04',
    label: 'Backend Services',
    tag: 'STAGE 04 · BACKEND SERVICES',
    text: 'End-to-end data persistence and synchronization verified through systematic debugging, testing, and QA.',
  },
];

export type ArchNodeKey =
  | 'user'
  | 'app'
  | 'access'
  | 'contracts'
  | 'blockchain'
  | 'records'
  | 'federated';

export interface ArchNodeSpec {
  key: ArchNodeKey;
  layerLabel: string;
  subLabel: string;
  title: string;
  what: string;
  why: string;
  how: string;
}

export const ARCH_STACK: ArchNodeSpec[] = [
  {
    key: 'user',
    layerLabel: '01. Authorized User',
    subLabel: 'Clinician / Patient',
    title: 'AUTHORIZED USER',
    what: 'Clinicians, patients, and authorized researchers initiating record requests.',
    why: 'Ensures only authenticated participants enter the healthcare data workflow.',
    how: 'Interacts with the Application Layer using verified identity credentials.',
  },
  {
    key: 'app',
    layerLabel: '02. Application Layer',
    subLabel: 'EHR Interface',
    title: 'APPLICATION LAYER',
    what: 'Client-facing interface for viewing, uploading, and managing EHR metadata.',
    why: 'Provides an intuitive, auditable surface without exposing raw cryptographic complexity.',
    how: 'Routes user actions to the Access Control layer.',
  },
  {
    key: 'access',
    layerLabel: '03. Access Control',
    subLabel: 'Permission Gate',
    title: 'ACCESS CONTROL',
    what: 'Role-based and policy-driven verification gate.',
    why: 'Prevents unauthorized reads or writes before any contract execution occurs.',
    how: 'Validates permissions and forwards authorized calls to Smart Contracts.',
  },
  {
    key: 'contracts',
    layerLabel: '04. Smart Contracts',
    subLabel: 'EHR Logic',
    title: 'SMART CONTRACTS',
    what: 'Programmatic rules governing electronic health record creation, updates, and consent verification.',
    why: 'Eliminates single-point tampering and enforces deterministic auditability across institutions.',
    how: 'Receives validated requests from Access Control and commits immutable state transitions to the Permissioned Blockchain.',
  },
  {
    key: 'blockchain',
    layerLabel: '05. Permissioned Blockchain',
    subLabel: 'Consensus Ledger',
    title: 'PERMISSIONED BLOCKCHAIN',
    what: 'Distributed ledger restricted to verified healthcare participants.',
    why: 'Guarantees privacy, data integrity, and tamper-evident audit trails.',
    how: 'Stores cryptographic proofs and pointers for Healthcare Records.',
  },
  {
    key: 'records',
    layerLabel: '06. Healthcare Records',
    subLabel: 'Encrypted EHRs',
    title: 'HEALTHCARE RECORDS',
    what: 'Structured electronic health records protected by cryptographic integrity.',
    why: 'Preserves longitudinal medical history reliably.',
    how: 'Accessed by authorized applications and privacy-preserving Federated Learning pipelines.',
  },
];

export const FEDERATED_NODE: ArchNodeSpec = {
  key: 'federated',
  layerLabel: 'Federated Learning System',
  subLabel:
    'Consumes verified, privacy-preserving healthcare records without centralizing raw patient data.',
  title: 'FEDERATED LEARNING SYSTEM',
  what: 'Distributed machine learning training across decentralized healthcare institutions.',
  why: 'Enables model training on clinical insights without centralizing sensitive patient records.',
  how: 'Reads permissioned, verified record references governed by the blockchain access layer.',
};

export interface RepoItem {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updated_at: string;
  html_url: string;
  fork: boolean;
}

export const VERIFIED_REPOS: RepoItem[] = [
  {
    name: 'Data_Analytics-Model',
    description: 'Analytical modeling repository.',
    language: 'Python',
    stars: 0,
    forks: 0,
    updated_at: '2026-07-21',
    html_url: 'https://github.com/niNja2910/Data_Analytics-Model',
    fork: false,
  },
  {
    name: 'mantra_masala',
    description: 'Good Job',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    updated_at: '2026-12-17',
    html_url: 'https://github.com/niNja2910/mantra_masala',
    fork: false,
  },
  {
    name: 'masala-e-mantra',
    description: 'Swaad Follows',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    updated_at: '2026-12-17',
    html_url: 'https://github.com/niNja2910/masala-e-mantra',
    fork: false,
  },
  {
    name: 'Voice-Assistant-Chatbot',
    description: 'AI Text-to-Speech Voice Assistant',
    language: 'Makefile',
    stars: 0,
    forks: 3,
    updated_at: '2024-07-14',
    html_url: 'https://github.com/niNja2910/Voice-Assistant-Chatbot',
    fork: false,
  },
  {
    name: 'TBFL',
    description: 'Web application project.',
    language: 'Vue',
    stars: 0,
    forks: 0,
    updated_at: '2024-11-25',
    html_url: 'https://github.com/niNja2910/TBFL',
    fork: false,
  },
  {
    name: 'AttendancePortal',
    description: 'Web-based attendance portal.',
    language: 'HTML',
    stars: 0,
    forks: 0,
    updated_at: '2026-10-12',
    html_url: 'https://github.com/niNja2910/AttendancePortal',
    fork: false,
  },
  {
    name: 'Saksham',
    description: 'Web project hosted on GitHub Pages.',
    language: 'HTML',
    stars: 0,
    forks: 0,
    updated_at: '2026-08-08',
    html_url: 'https://github.com/niNja2910/Saksham',
    fork: false,
  },
  {
    name: 'HealthFederated-Blockchain',
    description: 'Federated learning & blockchain healthcare reference fork.',
    language: null,
    stars: 0,
    forks: 0,
    updated_at: '2025-04-10',
    html_url: 'https://github.com/niNja2910/HealthFederated-Blockchain',
    fork: true,
  },
  {
    name: 'Complete-Dating-App',
    description: 'Production-ready dating app built with Flutter, FastAPI & PostgreSQL.',
    language: null,
    stars: 0,
    forks: 0,
    updated_at: '2026-07-21',
    html_url: 'https://github.com/niNja2910/Complete-Dating-App',
    fork: true,
  },
];

export type CapabilityKey = 'engineering' | 'analytics' | 'business' | 'leadership';

export interface CapabilityCluster {
  key: CapabilityKey;
  tag: string;
  title: string;
  shortTitle: string;
  shortSkills: string;
  color: string;
  tagClass: string;
  skills: string[];
  evidence: string;
  rectX: number;
  rectY: number;
  lineX: number;
  lineY: number;
}

export const CAPABILITY_CLUSTERS: CapabilityCluster[] = [
  {
    key: 'engineering',
    tag: 'CLUSTER 01 · ENGINEERING',
    title: 'Engineering Foundations',
    shortTitle: '01 · ENGINEERING',
    shortSkills: 'Flutter · Python · REST APIs',
    color: '#7995C6',
    tagClass: 'text-dark-secondary',
    skills: [
      'Flutter',
      'Dart',
      'Python',
      'REST APIs',
      'Software Architecture',
      'Blockchain Fundamentals',
    ],
    evidence:
      'Dignity of Noble (Flutter & REST APIs), CodeClouds IT Solutions (Visitor Management System & Clean Architecture), and Healthcare Blockchain System (2025).',
    rectX: 60,
    rectY: 65,
    lineX: 170,
    lineY: 110,
  },
  {
    key: 'analytics',
    tag: 'CLUSTER 02 · ANALYTICS & SYSTEMS',
    title: 'Analytics & Systems',
    shortTitle: '02 · ANALYTICS & SYSTEMS',
    shortSkills: 'SQL · Excel · Data Modeling',
    color: '#7995C6',
    tagClass: 'text-dark-secondary',
    skills: ['SQL', 'Excel', 'Analytical Thinking', 'Data-Oriented Problem-Solving'],
    evidence:
      'CAT 2025 LRDI 99.66 percentile, Data_Analytics-Model repository, and structured systems design.',
    rectX: 380,
    rectY: 65,
    lineX: 470,
    lineY: 110,
  },
  {
    key: 'business',
    tag: 'CLUSTER 03 · BUSINESS & STRATEGY',
    title: 'Business & Strategy',
    shortTitle: '03 · BUSINESS & STRATEGY',
    shortSkills: 'Stakeholders · Strategy',
    color: '#D7B982',
    tagClass: 'text-dark-tertiary',
    skills: [
      'Business Understanding',
      'Structured Problem-Solving',
      'Stakeholder Management',
      'Strategic Thinking',
    ],
    evidence:
      'MBA / PGP at IIM Rohtak (2026–28), Top 10 Percentile in Product Matters 3.0 (IIT Guwahati), and Incoming Technology Consulting Intern at EY.',
    rectX: 60,
    rectY: 275,
    lineX: 170,
    lineY: 310,
  },
  {
    key: 'leadership',
    tag: 'CLUSTER 04 · LEADERSHIP & EXECUTION',
    title: 'Leadership & Execution',
    shortTitle: '04 · LEADERSHIP & EXECUTION',
    shortSkills: 'Placement Ops · Negotiation',
    color: '#FF683D',
    tagClass: 'text-dark-primary',
    skills: [
      'Communication',
      'Coordination',
      'Negotiation',
      'Recruitment Operations',
      'Event Management',
    ],
    evidence:
      'Placement Coordinator at IIM Rohtak (210+ recruiter engagements, 630+ students, 100+ drives, 50+ corporate visits) & 2nd Place at IIT BHU Debate.',
    rectX: 380,
    rectY: 275,
    lineX: 470,
    lineY: 310,
  },
];

export const EDUCATION_ITEMS = [
  {
    period: '2026–2028 · CURRENT CHAPTER',
    institution: 'IIM ROHTAK',
    program: 'MBA / PGP 2026–28',
    dotClass: 'bg-dark-primary',
    periodClass: 'text-dark-primary',
  },
  {
    period: '2021–2025 · 90.80%',
    institution: 'GOVERNMENT COLLEGE OF ENGINEERING AND CERAMIC TECHNOLOGY, KOLKATA',
    program: 'B.Tech Computer Science and Engineering',
    dotClass: 'bg-dark-secondary',
    periodClass: 'text-dark-secondary',
  },
  {
    period: '2020–2021 · 91.17%',
    institution: 'HEM SHEELA MODEL SCHOOL, DURGAPUR',
    program: 'Class XII, CBSE',
    dotClass: 'bg-dark-outline',
    periodClass: 'text-dark-on-surface-variant',
  },
  {
    period: '2018–2019 · 91.50%',
    institution: 'BEACHWOOD SCHOOL, DURGAPUR',
    program: 'Class X, ICSE',
    dotClass: 'bg-dark-outline',
    periodClass: 'text-dark-on-surface-variant',
  },
];

export const ACHIEVEMENT_BADGES = [
  {
    stat: '2×',
    statClass: 'text-dark-on-surface-bright',
    label: 'NDA Written Exam Qualification',
  },
  {
    stat: '2ND PLACE',
    statClass: 'text-dark-tertiary',
    label: 'Kashiyatra 2024 Debate, IIT BHU',
  },
  {
    stat: 'TOP 10%',
    statClass: 'text-dark-secondary',
    label: 'Product Matters 3.0, E-Cell IIT Guwahati',
  },
  {
    stat: 'FINALIST',
    statClass: 'text-dark-on-surface-bright',
    label: 'UHackathon 4.0 Meta, UPES',
  },
  {
    stat: 'FINALIST',
    statClass: 'text-dark-on-surface-bright',
    label: 'NEED Entrepreneurial Drive, UDGAM',
  },
  {
    stat: 'TOPPER',
    statClass: 'text-dark-tertiary',
    label: 'Matriculation Topper',
  },
];

export const HUMAN_PERSPECTIVES = [
  "\"I like understanding how things work. Especially when they don't.\"",
  '"Curiosity is a pretty good career strategy."',
  '"Somewhere between a terminal and a boardroom."',
  '"Still a builder. Just thinking about bigger systems now."',
];

export const CONTACT_EMAIL = 'yashwantkumar.connect@gmail.com';
export const GITHUB_URL = 'https://github.com/niNja2910';
export const LINKEDIN_URL = 'https://www.linkedin.com';

export const RESUME_BRIEF_TEXT = `YASHWANT KUMAR — EXECUTIVE BRIEF
MBA Candidate, IIM Rohtak (PGP 2026–28) | B.Tech CSE (90.80%)
Incoming Technology Consulting Intern · EY
Email: ${CONTACT_EMAIL}
GitHub: ${GITHUB_URL}

EXPERIENCE
- Placement Coordinator, Placement Committee, IIM Rohtak (2026–27)
  210+ recruiter engagements · 630+ students coordinated · 100+ recruitment drives · 50+ corporate visits
  Core Team Member · Spearheaded sponsorship acquisition
- Flutter Developer Intern, Dignity of Noble (Apr 2025 – Sep 2025)
  End-to-end development and maintenance, scalable Flutter modules, REST APIs, QA, stakeholder alignment
- Application Development Intern, CodeClouds IT Solutions (Aug 2024 – Feb 2025)
  Performance-based internship extension · Scrum & Kanban · Visitor Management System UI/UX · Clean Architecture

FLAGSHIP PROJECT
- Blockchain-Based Healthcare Record Management (2025, GCECT)
  Permissioned blockchain architecture, smart contracts for EHRs, federated learning integration

EDUCATION & CREDENTIALS
- IIM Rohtak — MBA / PGP (2026–28)
- GCECT Kolkata — B.Tech Computer Science and Engineering (2021–25), 90.80%
- CAT 2025: 98.69 Percentile (LRDI: 99.66 Percentile)
- Hem Sheela Model School, Durgapur — Class XII CBSE (2020–21), 91.17%
- Beachwood School, Durgapur — Class X ICSE (2018–19), 91.50%

ACHIEVEMENTS
- 2x NDA Written Exam Qualification
- 2nd Place, Kashiyatra 2024 Debate, IIT BHU
- Top 10%, Product Matters 3.0, E-Cell IIT Guwahati
- Finalist, UHackathon 4.0 Meta, UPES
- Finalist, NEED Entrepreneurial Drive, UDGAM
- Matriculation Topper
`;
