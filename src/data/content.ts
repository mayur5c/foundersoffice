export interface PlaybookPillar {
  id: string;
  index: string;
  category: string;
  title: string;
  summary: string;
  frameworkTitle: string;
  keyQuestions: string[];
  operatingArtifacts: string[];
  commonPitfall: string;
}

export interface OperatingStep {
  index: string;
  phase: string;
  title: string;
  description: string;
  deliverable: string;
  example: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  companyTag?: string;
  role: string;
  period: string;
  sector: string;
  summary: string;
  highlights: string[];
  current?: boolean;
}

export type RoleTrack = 'founders-office' | 'chief-of-staff' | 'executive-assistant';

export interface SampleRoleRow {
  id: string;
  posted: string;
  company: string;
  stage: string;
  role: string;
  track: RoleTrack;
  trackLabel: string;
  experience: string;
  location: string;
  compensation: string;
  source: string;
}

export interface SheetAccessPass {
  id: '1-month' | '3-month';
  name: string;
  priceInr: string;
  cadenceNote: string;
  highlight?: string;
  summary: string;
  features: string[];
}

export interface SheetFaqItem {
  question: string;
  answer: string;
}

export const CONTACT_INFO = {
  name: 'Mayur Chopra',
  initials: 'MC',
  currentRole: 'Senior Executive — Founder’s Office',
  currentCompany: 'Puran Chand Jain & Sons Pvt. Ltd. (PCJ Group)',
  location: 'New Delhi, India',
  email: 'mayur5chopra@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mayurchopra/',
};

export const HERO_PROOF_ITEMS = [
  {
    label: 'Founder’s Office',
    detail: 'Puran Chand Jain & Sons Pvt. Ltd. (PCJ Group)',
  },
  {
    label: 'FMCG, Deep-Tech & Startups',
    detail: 'Zone Beverages · Nanosafe · Vecros · Trek Story',
  },
  {
    label: '~10 Years Operating Track',
    detail: 'Strategy, NPD/EPD, MIS & cross-functional execution',
  },
];

export const PLAYBOOK_PILLARS: PlaybookPillar[] = [
  {
    id: 'role-clarity',
    index: '01',
    category: 'Role Clarity',
    title: 'Understand the role',
    summary:
      'What a Founder’s Office actually does, how it differs from consulting or operations, and what founders expect from the role.',
    frameworkTitle: 'The Mandate Boundary Check',
    keyQuestions: [
      'Is the founder hiring for a strategic analyst, an execution owner, or a Chief of Staff?',
      'Which 2–3 quarterly priorities will stall if nobody connects the dots across teams?',
      'Where does your authority start—and where must functional heads stay primary owners?',
    ],
    operatingArtifacts: [
      '30-60-90 Day Priority Charter signed off with leadership',
      'Weekly Founder Decision Queue (decisions needed vs. updates)',
      'Cross-functional RACI map for active strategic projects',
    ],
    commonPitfall:
      'Treating the Founder’s Office like an internal slide-deck agency instead of owning operational follow-through after the review.',
  },
  {
    id: 'business-thinking',
    index: '02',
    category: 'Business Thinking',
    title: 'Think like an operator',
    summary:
      'Build a working understanding of P&L, unit economics, sales, distribution, manufacturing and business performance.',
    frameworkTitle: 'Commercial & Unit-Economics Driver Tree',
    keyQuestions: [
      'What actually drives contribution margin across SKUs, pack formats, or channels?',
      'Where are capacity, space, or distribution bottlenecks capping throughput today?',
      'How do pricing, raw-material costs, and vendor terms move the bottom line?',
    ],
    operatingArtifacts: [
      'SKU-level pricing, costing, and margin sensitivity model',
      'Category & competitor benchmarking memo (formats, price ladders, positioning)',
      'Plant capacity and space-utilisation diagnostic tracker',
    ],
    commonPitfall:
      'Presenting top-line market size estimates without checking unit economics, machine compatibility, or distributor pull.',
  },
  {
    id: 'execution',
    index: '03',
    category: 'Execution',
    title: 'Turn ambiguity into action',
    summary:
      'Structure unclear problems, align stakeholders, create useful MIS and drive projects through to measurable outcomes.',
    frameworkTitle: 'NPD / Strategic Workstream Launch Loop',
    keyQuestions: [
      'What is the single smallest proof point required before committing capital or vendor POs?',
      'Which handoffs—R&D, packaging, suppliers, sales—carry the highest slippage risk?',
      'Who owns each milestone date, and what triggers an escalation before a deadline slips?',
    ],
    operatingArtifacts: [
      'Structured workstream tracker with owner, dependency, and review cadence',
      'Vendor & packaging specification comparison matrix',
      'Pre-launch readiness checklist covering trials, costing, and supply',
    ],
    commonPitfall:
      'Chasing verbal updates in scattered chats instead of maintaining one shared source of truth with explicit owners and due dates.',
  },
  {
    id: 'career-positioning',
    index: '04',
    category: 'Career Positioning',
    title: 'Position your experience',
    summary:
      'Translate your background into a credible Founder’s Office narrative, including your CV, LinkedIn and interview stories.',
    frameworkTitle: 'Operator Narrative & Proof-Point Matrix',
    keyQuestions: [
      'Which past projects prove you brought structure to an ambiguous business problem?',
      'Can you narrate a decision you influenced using commercial data—not just effort?',
      'How does your functional background reduce ramp-up time for the hiring founder?',
    ],
    operatingArtifacts: [
      '1-page operator CV framed around commercial outcomes & cross-functional scope',
      '3 structured interview case stories (Ambiguity → Fact Base → Alignment → Outcome)',
      'Targeted cold-outreach note tailored to a founder’s current business stage',
    ],
    commonPitfall:
      'Listing generic responsibilities ("assisted leadership") instead of showing concrete artefacts, research volume, or operational outcomes.',
  },
  {
    id: 'analytics',
    index: '05',
    category: 'Analytics',
    title: 'Use data to decide',
    summary:
      'Know which metrics matter, how to build decision-ready dashboards and how to communicate insights to leadership.',
    frameworkTitle: 'Decision-Ready MIS Architecture',
    keyQuestions: [
      'Which 5 leading indicators tell leadership whether this month is on track?',
      'What changed versus plan—and what is the root cause behind the variance?',
      'What concrete decision should the room make in the next 15 minutes from this chart?',
    ],
    operatingArtifacts: [
      'Weekly leadership MIS pack (headline variance first, backup tables second)',
      'Primary market research synthesis sheet (structured interviews & gap tagging)',
      'Order-trend and category P&L variance dashboard in Excel or Python',
    ],
    commonPitfall:
      'Building cluttered 20-tab dashboards that report historical noise without surfacing the one decision leadership needs to act on.',
  },
  {
    id: 'growth',
    index: '06',
    category: 'Growth',
    title: 'Build a growth path',
    summary:
      'Identify capability gaps and create a practical development plan for strategy, business operations or general management.',
    frameworkTitle: 'General Management Capability Ladder',
    keyQuestions: [
      'Are you building repeatable depth in P&L modelling, GTM, or operations—not just coordination?',
      'Which business line or category can you own end-to-end over the next 12 months?',
      'What skill gap separates your current scope from a Chief of Staff or Business Head mandate?',
    ],
    operatingArtifacts: [
      'Quarterly capability audit across Finance, Ops, GTM, Analytics, and People',
      'Internal pitch memo to take P&L or category ownership of a new initiative',
      'Personal operating log capturing decisions made, hypotheses tested, and lessons',
    ],
    commonPitfall:
      'Staying purely reactive to ad-hoc founder requests without carving out visible ownership of at least one core business lever.',
  },
];

export const SAMPLE_ROLE_ROWS: SampleRoleRow[] = [
  {
    id: 'role-1',
    posted: 'Today',
    company: 'D2C Consumer & Beverage Brand',
    stage: 'Series B · Consumer',
    role: 'Manager — Founder’s Office (Category & Ops)',
    track: 'founders-office',
    trackLabel: 'Founder’s Office',
    experience: '2–5 yrs',
    location: 'Delhi NCR',
    compensation: '₹18–26 LPA',
    source: 'Direct Founder Post',
  },
  {
    id: 'role-2',
    posted: 'Today',
    company: 'B2B Industrial Supply Platform',
    stage: 'Series A · Commerce',
    role: 'Chief of Staff to CEO',
    track: 'chief-of-staff',
    trackLabel: 'Chief of Staff',
    experience: '4–7 yrs',
    location: 'Bengaluru',
    compensation: '₹28–40 LPA',
    source: 'VC Portfolio Board',
  },
  {
    id: 'role-3',
    posted: 'Yesterday',
    company: 'AI Workflow & Enterprise SaaS',
    stage: 'Seed · Funded',
    role: 'Executive Assistant to Co-Founders',
    track: 'executive-assistant',
    trackLabel: 'Executive Assistant',
    experience: '2–5 yrs',
    location: 'Bengaluru / Hybrid',
    compensation: '₹12–18 LPA',
    source: 'Direct Founder Post',
  },
  {
    id: 'role-4',
    posted: 'Yesterday',
    company: 'Specialty FMCG & Foods Group',
    stage: 'Profitable · Scale',
    role: 'Founder’s Office — Strategy & MIS',
    track: 'founders-office',
    trackLabel: 'Founder’s Office',
    experience: '1–4 yrs',
    location: 'Gurugram',
    compensation: '₹14–22 LPA',
    source: 'Leadership Network',
  },
  {
    id: 'role-5',
    posted: '2 days ago',
    company: 'Climate & Deep-Tech Manufacturing',
    stage: 'Series A · Hardware',
    role: 'Chief of Staff — Commercialisation',
    track: 'chief-of-staff',
    trackLabel: 'Chief of Staff',
    experience: '3–6 yrs',
    location: 'Pune / Mumbai',
    compensation: '₹24–35 LPA',
    source: 'Direct Founder Post',
  },
  {
    id: 'role-6',
    posted: '2 days ago',
    company: 'Fintech Wealth Advisory Startup',
    stage: 'Series B · Fintech',
    role: 'Founder’s EA & Operations Coordinator',
    track: 'executive-assistant',
    trackLabel: 'Executive Assistant',
    experience: '3–6 yrs',
    location: 'Mumbai',
    compensation: '₹15–22 LPA',
    source: 'LinkedIn Curated',
  },
  {
    id: 'role-7',
    posted: '3 days ago',
    company: 'Quick-Commerce Consumer Brand',
    stage: 'Pre-Series A',
    role: 'Founder’s Associate — GTM & Growth',
    track: 'founders-office',
    trackLabel: 'Founder’s Office',
    experience: '1–3 yrs',
    location: 'Delhi NCR',
    compensation: '₹12–18 LPA',
    source: 'Direct Founder Post',
  },
  {
    id: 'role-8',
    posted: '3 days ago',
    company: 'Early-Stage Venture Fund',
    stage: 'Institutional VC',
    role: 'Executive Assistant to Managing Partner',
    track: 'executive-assistant',
    trackLabel: 'Executive Assistant',
    experience: '3–7 yrs',
    location: 'Bengaluru',
    compensation: '₹16–24 LPA',
    source: 'VC Network',
  },
];

export const SHEET_ACCESS_PASSES: SheetAccessPass[] = [
  {
    id: '1-month',
    name: '1-Month Access Pass',
    priceInr: '₹499',
    cadenceNote: 'One-time · No auto-debit',
    summary: 'Ideal if you are actively interviewing and want immediate access to fresh founder-led roles.',
    features: [
      'Direct view access shared to your Gmail / Google Workspace',
      'Curated Founder’s Office, Chief of Staff & EA roles added regularly',
      'Direct founder LinkedIn posts, apply links, experience & location tags',
      'Zero recurring charges or hidden renewals',
    ],
  },
  {
    id: '3-month',
    name: '3-Month Access Pass',
    priceInr: '₹999',
    cadenceNote: '₹333/mo · Save 33% · One-time',
    highlight: 'Most Practical',
    summary: 'Built for a complete transition cycle—from role discovery and outreach through final interviews.',
    features: [
      'Full 90-day live Google Sheet access shared to your Gmail',
      'Every new Founder’s Office, Chief of Staff & EA listing as it drops',
      'Direct founder posts + VC portfolio openings before boards get crowded',
      'Includes filterable columns for stage, experience, location & source',
    ],
  },
];

export const SHEET_FAQS: SheetFaqItem[] = [
  {
    question: 'How do I receive access to the Google Sheet?',
    answer:
      'Once your pass is confirmed, view access to the live Google Sheet is shared directly to the Gmail or Google Workspace email address you provide—so you can filter, bookmark, and check fresh roles anytime.',
  },
  {
    question: 'What roles and columns are tracked inside?',
    answer:
      'The tracker focuses tightly on Founder’s Office, Chief of Staff, and Executive Assistant (EA) openings across India’s startup, FMCG, and tech ecosystems. Each row tracks date posted, company & stage, role title, experience range, location, compensation (when disclosed), source, and direct application or founder post link.',
  },
  {
    question: 'Is there any auto-renewal or subscription lock-in?',
    answer:
      'No. Both the 1-Month (₹499) and 3-Month (₹999) passes are one-time payments with zero auto-debit. You only renew if you still need the tracker.',
  },
];

export const EXECUTIVE_METRICS = [
  {
    value: '~10 Yrs',
    label: 'Cross-sector execution',
  },
  {
    value: '40+',
    label: 'Manufacturers researched',
  },
  {
    value: '3× FO + 1×',
    label: 'Founder’s Office & Co-Founder',
  },
  {
    value: '6',
    label: 'Core functions bridged',
  },
];

export const COMPETENCY_GROUPS = [
  {
    label: 'Strategy & Commercial',
    items: [
      'Business Planning',
      'FMCG & Coffee Category Strategy',
      'P&L & Revenue Modelling',
      'NPD / EPD',
      'Pricing & Costing',
      'Market Research',
      'SKU Strategy',
    ],
  },
  {
    label: 'Operations & Execution',
    items: [
      'Manufacturing Capacity Utilisation',
      'Space Utilisation',
      'Packaging & Supplier Coordination',
      'SOP Development',
      'Process Improvement',
      'Stakeholder Alignment',
    ],
  },
  {
    label: 'Analytics & Digital Stack',
    items: [
      'Excel & Google Sheets',
      'Python (Pandas · NumPy)',
      'MIS & Dashboard Reporting',
      'Time-Series Forecasting',
      'CRM & Lead Pipelines',
      'SEO · SEM · Meta Ads',
    ],
  },
];

export const CREDENTIALS = {
  education:
    'B.Tech, Mechanical & Automation Engineering — Maharaja Agrasen Institute of Technology (MAIT), GGSIPU, Delhi (2016)',
  certifications: [
    'Lean Six Sigma Green Belt',
    'MS Excel Specialisation (Macquarie University)',
    'Business Analytics Using Python',
    'UI/UX Specialisation',
    'Google Analytics',
    'Adobe Certified Expert — Premiere Pro',
  ],
};

export const OPERATING_STEPS: OperatingStep[] = [
  {
    index: '01',
    phase: 'Frame',
    title: 'Define the problem',
    description:
      'Clarify the outcome, constraints, stakeholders and what success should look like before jumping into analysis.',
    deliverable: '1-page problem brief & success criteria',
    example:
      'Defining whether a coffee portfolio expansion is optimising for retail shelf velocity, institutional food-service volume, or margin mix.',
  },
  {
    index: '02',
    phase: 'Understand',
    title: 'Get close to the data',
    description:
      'Build the fact base: ground process, unit numbers, customer context, factory realities and root causes.',
    deliverable: 'Fact base, market benchmarks & capacity diagnostics',
    example:
      'Interviewing 40+ water tank manufacturers directly or auditing Alwar plant floor space and machine compatibility firsthand.',
  },
  {
    index: '03',
    phase: 'Align',
    title: 'Bring people together',
    description:
      'Translate analysis into crisp options, commercial trade-offs, named ownership and realistic timelines.',
    deliverable: 'Decision memo with owners, costing & milestones',
    example:
      'Aligning vendors, packaging specifications, commercial costing, and sales stakeholders into one launch readiness plan.',
  },
  {
    index: '04',
    phase: 'Execute',
    title: 'Track the outcome',
    description:
      'Follow through relentlessly, remove cross-functional blockers and measure whether the change showed up in the numbers.',
    deliverable: 'Weekly MIS cadence & post-launch variance review',
    example:
      'Running crisp management review packs that separate signal from noise and close open operational loops.',
  },
];

export const CORE_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'pcj-group',
    company: 'Puran Chand Jain & Sons Pvt. Ltd.',
    companyTag: 'PCJ Group · Zone Beverages',
    role: 'Senior Executive — Founder’s Office',
    period: 'Jul 2026 – Present',
    sector: 'FMCG & Beverages',
    current: true,
    summary:
      'Supporting leadership across strategic and operational initiatives for the FMCG business, including Zone Beverages and its coffee and beverage portfolio.',
    highlights: [
      'Contribute to Zone’s coffee category strategy through market and competitor benchmarking, SKU opportunity assessment, pricing and costing analysis, and revenue modelling across instant blends, single-serve sachets, frappe powders, and institutional formats.',
      'Coordinate end-to-end NPD and EPD execution—concept evaluation, sample reviews, vendor discussions, packaging specifications, machine compatibility, product trials, and launch readiness.',
      'Analyse space and manufacturing capacity utilisation at the Zone Beverages Alwar facility to identify operational efficiency improvements.',
      'Prepare leadership MIS reports, review milestones, and analytical packs for cross-functional decision-making.',
    ],
  },
  {
    id: 'nanosafe',
    company: 'Nanosafe Solutions Pvt. Ltd.',
    role: 'Manager — Founder’s Office',
    period: 'Jan 2025 – Jul 2026',
    sector: 'Deep-Tech Material Science',
    summary:
      'Partnered with founders on strategic growth, B2B commercialisation, primary market research, and founder-led initiatives.',
    highlights: [
      'Conducted primary market research across the water tank manufacturing industry, engaging 40+ manufacturers to pinpoint market gaps and commercialisation opportunities.',
      'Established partnerships with 4 engineering colleges for pilot programmes supporting the company’s B2B commercialisation platform.',
      'Supported customer acquisition, brand development, and business growth through structured market mapping and stakeholder outreach.',
    ],
  },
  {
    id: 'vecros',
    company: 'Vecros Technologies Pvt. Ltd.',
    role: 'Founder’s Office — Operations Manager',
    period: 'Mar 2024 – Dec 2024',
    sector: 'Autonomous Drone Startup',
    summary:
      'Supported leadership across enterprise & retail customer experience, digital growth, flagship events, and business execution.',
    highlights: [
      'Planned and coordinated company representation at flagship industry events including NVIDIA AI Summit and Bharat Drone Manthan.',
      'Executed SEO, SEM, and Meta advertising campaigns to strengthen inbound visibility and lead generation.',
      'Managed inbound and outbound technical and commercial engagement across enterprise and retail customers alongside sales and customer success teams.',
    ],
  },
  {
    id: 'trek-story',
    company: 'Trek Story Pvt. Ltd.',
    role: 'Co-Founder & Business Head',
    period: 'Jun 2022 – Feb 2024',
    sector: 'Consumer Travel Venture',
    summary:
      'Co-founded and operated a consumer startup from zero to launch, owning operations, digital product delivery, and early customer acquisition.',
    highlights: [
      'Led a 6-member team alongside the co-founder, mentoring early-career teammates in sales execution, operations, and community building.',
      'Oversaw end-to-end build of the Trek Story website and Android application while onboarding vendor partners and delivering initial customer experiences.',
    ],
  },
];

export const EARLIER_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'blue-heart',
    company: 'Blue Heart Robotics Pvt. Ltd.',
    role: 'Marketing Manager',
    period: 'Nov 2018 – Sep 2021',
    sector: 'Robotics Startup',
    summary:
      'Led digital GTM, website ownership, Google Product Listing Ads (PLA), and CRM lead-pipeline evaluation alongside founders.',
    highlights: [
      'Built lead-generation databases, prospect-management workflows, and Google PLA campaigns while supporting marketing team hiring and onboarding.',
    ],
  },
  {
    id: 'teleperformance',
    company: 'Teleperformance India Pvt. Ltd.',
    role: 'Technical Support Advisor',
    period: '2017–2018 · 2021–2022',
    sector: 'Enterprise SaaS CX (Adobe Creative Cloud)',
    summary:
      'Resolved complex retail and enterprise escalations for Adobe Creative Cloud and partnered with internal teams on recurring bug documentation.',
    highlights: [
      'Recognised with Customer Quality Star award; earned Adobe Certified Expert — Premiere Pro credential.',
    ],
  },
  {
    id: 'industrybuying',
    company: 'Emtex Engineering Pvt. Ltd.',
    companyTag: 'Industrybuying.com',
    role: 'Graduate Trainee Engineer — Category Management',
    period: 'Aug 2016 – May 2017',
    sector: 'B2B Industrial E-Commerce',
    summary:
      'Supported category heads with product-category performance tracking, P&L analysis, MIS reporting, and order-trend reviews.',
    highlights: [
      'Built category-level MIS reports and order-trend analyses to support pricing and assortment decisions.',
    ],
  },
];

export const CONSULTATION_TOPICS = [
  {
    id: 'role-exploration',
    label: 'Role Exploration',
    prompt: 'Clarify whether Founder’s Office, EA, or Chief of Staff fits your strengths and career stage.',
  },
  {
    id: 'career-transition',
    label: 'Career Transition',
    prompt: 'Reposition your CV, LinkedIn, and past projects into a sharp Founder’s Office narrative.',
  },
  {
    id: 'interview-prep',
    label: 'Interview Prep',
    prompt: 'Stress-test case framing, commercial thinking, and stakeholder stories before founder rounds.',
  },
  {
    id: 'mis-execution',
    label: 'First 90 Days & MIS',
    prompt: 'Structure leadership MIS, cross-functional workstreams, and early wins in a new FO role.',
  },
];
