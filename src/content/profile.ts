/**
 * Single source of truth for structured portfolio content.
 * Grounded in verified LinkedIn profile details and CV records.
 */

export const SITE_URL = "https://www.prasampradhan.name.np";

export const person = {
  name: "Prasam Pradhan",
  role: "MSc Business & Data Analytics",
  headline:
    "MSc Business & Data Analytics | Product Management | Business Intelligence | Data Analytics | Technology & Innovation",
  discipline: "Product Management, Business Intelligence & Data Analytics",
  location: "London, UK / Lalitpur, Nepal",
  email: "mailprasam7@gmail.com",
  phone: "+977 9845766662",
  phoneHref: "+9779845766662",
  linkedin: "https://www.linkedin.com/in/prasam-pradhan-65b181252/",
  github: "https://github.com/PRASAMMM",
  cv: "/Prasam-Pradhan-CV.pdf",
  cvFileName: "Prasam-Pradhan-CV.pdf",
  currentStatus: "Ravensbourne University London",
} as const;

export const hero = {
  eyebrow: `MSc Business & Data Analytics · ${person.location}`,
  headline: "Turning ambiguity into",
  headlineAccent: "measurable product delivery.",
  lede:
    "Product Manager and Computer Science Engineering graduate pursuing an MSc in Business & Data Analytics in London. I bridge business strategy, analytics, and engineering execution — owning outcomes end to end.",
  supporting:
    "Previously led product delivery for Revvlow's multi-vendor marketplace, built Java/Spring Boot backend systems at PCS, and digitized warehouse workflows at Ncell.",
  focusTags: [
    "Product Management",
    "Business Intelligence",
    "Data Analytics",
    "Technology & Innovation",
  ],
} as const;

export type FocusPillar = {
  index: string;
  title: string;
  description: string;
};

export const about = {
  statement:
    "My work sits at the intersection of product ownership, analytical rigour, and technical credibility — moving smoothly from stakeholder problem framing to shipped software and measurable operational gains.",
  pillars: [
    {
      index: "01",
      title: "Product & Delivery Ownership",
      description:
        "Translating ambiguous product goals into lean MVP roadmaps, sprint execution, and audit-ready delivery governance with 100% SLA adherence.",
    },
    {
      index: "02",
      title: "Business & Data Analytics",
      description:
        "Applying structured problem framing, AS-IS / TO-BE process modelling, and BI thinking to turn operational bottlenecks into clear, evidence-backed decisions.",
    },
    {
      index: "03",
      title: "Technical Grounding",
      description:
        "A B.Tech in Computer Science Engineering and hands-on Java / Spring Boot, OpenCV, and JavaScript experience keep architectural conversations grounded and practical.",
    },
  ] satisfies FocusPillar[],
};

export type Metric = {
  value: string;
  unit?: string;
  label: string;
  context: string;
};

export const metrics: Metric[] = [
  {
    value: "NPR 5L+",
    label: "Operational cost eliminated",
    context:
      "Led warehouse & GDN process digitalization at Ncell — roughly USD 3,700 removed from annual OPEX.",
  },
  {
    value: "100",
    unit: "%",
    label: "SLA adherence",
    context:
      "Maintained across all project phases at revvlow through structured sprint planning and backlog ownership.",
  },
  {
    value: "30",
    label: "Largest team led",
    context:
      "International Relations Committee at graVITas (2025), alongside a 25-member team at Riviera, VIT University.",
  },
  {
    value: "Zero",
    label: "Missed deadlines",
    context:
      "Across a full multi-vendor marketplace product lifecycle from discovery and roadmap through delivery.",
  },
];

export type Role = {
  id: string;
  title: string;
  company: string;
  employmentType: string;
  location: string;
  period: string;
  from: string;
  to: string;
  summary: string;
  highlights: string[];
  skills: string[];
};

export const experience: Role[] = [
  {
    id: "revvlow",
    title: "Project Manager",
    company: "revvlow",
    employmentType: "Full-time",
    location: "Pulchowk, Lalitpur",
    period: "Mar 2026 – Aug 2026",
    from: "2026-03",
    to: "2026-08",
    summary:
      "Managed end-to-end product development and delivery for Revvlow, a multi-vendor marketplace platform — holding scope, timeline, quality, and stakeholder alignment.",
    highlights: [
      "Owned product and delivery strategy, sprint planning, and backlog prioritisation in Jira alongside Confluence risk registers and delivery trackers.",
      "Turned ambiguous early requirements into a lean MVP roadmap backed by user research and weekly stakeholder reviews.",
      "Mentored engineers on technical ownership and code quality, maintaining 100% SLA adherence across all delivery phases.",
    ],
    skills: ["Project Management", "Agile Methodologies", "Jira", "Confluence", "Roadmapping"],
  },
  {
    id: "pcs",
    title: "Junior Java Developer",
    company: "Professional Computer System P.Ltd (PCS)",
    employmentType: "Internship",
    location: "Lalitpur, Nepal",
    period: "Dec 2025 – Apr 2026",
    from: "2025-12",
    to: "2026-04",
    summary:
      "Hands-on Java-based backend development using Spring Boot to build scalable enterprise applications across the full Software Development Lifecycle.",
    highlights: [
      "Implemented and maintained backend features with Java and Spring Boot on enterprise delivery timelines.",
      "Translated client requirements into clear technical specifications and resolved pre-release defects through proactive QA and debugging.",
    ],
    skills: ["Java", "Spring Boot", "SDLC", "Agile", "Requirements Analysis"],
  },
  {
    id: "riviera",
    title: "Special Event Manager",
    company: "Riviera, VIT University",
    employmentType: "Seasonal",
    location: "Vellore, India",
    period: "Jan 2025 – Mar 2025",
    from: "2025-01",
    to: "2025-03",
    summary:
      "Appointed Manager of the Special Guest Care Committee (selected from 20+ candidates), leading a 25-member team in coordination with senior university leadership.",
    highlights: [
      "Directed logistics, scheduling, hospitality workflows, and on-ground execution across multiple high-volume festival days.",
      "Managed real-time escalation and cross-committee coordination under tight operational deadlines.",
    ],
    skills: ["Team Leadership", "Stakeholder Management", "Operations"],
  },
  {
    id: "gravitas-2024",
    title: "Special Event Coordinator",
    company: "graVITas VIT Vellore",
    employmentType: "Seasonal",
    location: "Vellore, India",
    period: "Aug 2024 – Oct 2024",
    from: "2024-08",
    to: "2024-10",
    summary:
      "Coordinated planning, stakeholder communication, and on-site delivery for VIT University's flagship international technical festival.",
    highlights: [
      "Managed cross-team communication and presentation briefings across transport and logistics workstreams.",
      "Recognised for consistent execution and progressed to Special Event Manager the following year.",
    ],
    skills: ["Communication", "Presentation Skills", "Event Coordination"],
  },
  {
    id: "ncell",
    title: "Business Analyst",
    company: "Ncell",
    employmentType: "Internship",
    location: "Kathmandu, Nepal",
    period: "Jun 2024 – Jul 2024",
    from: "2024-06",
    to: "2024-07",
    summary:
      "Contributed to warehouse process digitalization and developed implementation plans for transitioning from manual to digital workflows, including digitizing the manual GDN (Goods Dispatch Note) process.",
    highlights: [
      "Conducted stakeholder interviews and AS-IS / TO-BE workflow mapping across IT and operations units to eliminate manual bottlenecks.",
      "Built digitalization prototypes and workflow documentation adopted by operations, removing NPR 5L+ (~USD 3,700) in annual OPEX.",
    ],
    skills: ["OpenCV", "JavaScript", "Business Analysis", "Process Digitalization", "BRDs"],
  },
];

export type CaseStudy = {
  id: string;
  index: string;
  title: string;
  org: string;
  year: string;
  kind: string;
  problem: string;
  approach: string[];
  outcome: string;
  outcomeMetric: { value: string; label: string };
  tags: string[];
};

export const work: CaseStudy[] = [
  {
    id: "revvlow-marketplace",
    index: "01",
    title: "Revvlow Multi-Vendor Marketplace",
    org: "revvlow · Pulchowk, Lalitpur",
    year: "2026",
    kind: "End-to-end product management & delivery",
    problem:
      "Launching a multi-vendor marketplace platform for the Nepalese market from an ambiguous early scope without established sprint governance or delivery workflows.",
    approach: [
      "Defined product and delivery strategy, turning user research and stakeholder goals into a lean, phased MVP roadmap.",
      "Built team workflows, Jira sprint cadences, and Confluence risk registers from the ground up with clear developer ownership.",
      "Led weekly capacity, risk, and delivery reviews while mentoring engineers on decision-making and code quality.",
    ],
    outcome:
      "Delivered every roadmap milestone with 100% SLA adherence across all project phases and zero missed deadlines.",
    outcomeMetric: { value: "100%", label: "SLA adherence" },
    tags: ["Product Management", "Multi-Vendor Marketplace", "Agile / Scrum", "Jira & Confluence"],
  },
  {
    id: "ncell-gdn-digitalization",
    index: "02",
    title: "Warehouse & GDN Process Digitalization",
    org: "Ncell · Kathmandu, Nepal",
    year: "2024",
    kind: "Business analysis & workflow transformation",
    problem:
      "Paper-heavy warehouse workflows — notably the manual Goods Dispatch Note (GDN) process — absorbed operational budget and slowed cross-unit handoffs.",
    approach: [
      "Interviewed stakeholders across IT and warehouse operations to map AS-IS workflows and isolate manual friction points.",
      "Designed optimised TO-BE digital workflows and actionable implementation plans rather than lifting broken paper steps.",
      "Digitized the manual GDN workflow using JavaScript and OpenCV-assisted tooling, backed by clear Business Requirement Documents.",
    ],
    outcome:
      "Eliminated manual GDN bottlenecks and removed over NPR 5 Lakhs (~USD 3,700) in annual operational expenditure, adopted directly by operations.",
    outcomeMetric: { value: "NPR 5L+", label: "OPEX removed" },
    tags: ["Digital Transformation", "GDN Digitalization", "OpenCV", "JavaScript", "BRDs"],
  },
];

export type Education = {
  id: string;
  institution: string;
  qualification: string;
  detail?: string;
  highlight?: string;
  location: string;
  period: string;
  primary?: boolean;
};

export const education: Education[] = [
  {
    id: "ravensbourne",
    institution: "Ravensbourne University London",
    qualification: "MSc, Business and Data Analytics",
    highlight: "Student Course Representative · Students' Parliament · Student Leadership & Representation",
    location: "London, UK",
    period: "Sep 2026 – Sep 2027",
    primary: true,
  },
  {
    id: "vit",
    institution: "Vellore Institute of Technology",
    qualification: "B.Tech, Computer Science Engineering",
    location: "Vellore, India",
    period: "Aug 2022 – Jul 2026",
  },
  {
    id: "kws",
    institution: "Kathmandu World School",
    qualification: "High School Diploma, Science",
    location: "Nepal",
    period: "Aug 2019 – Aug 2021",
  },
  {
    id: "gems",
    institution: "GEMS Institute of Higher Education",
    qualification: "Secondary Education Examination (SEE)",
    location: "Lalitpur, Nepal",
    period: "Feb 2019",
  },
];

export type LeadershipRole = {
  id: string;
  title: string;
  organisation: string;
  period: string;
  metric?: { value: string; label: string };
  summary: string;
};

export const leadership: LeadershipRole[] = [
  {
    id: "ravensbourne-parliament",
    title: "Student Course Representative — Students' Parliament",
    organisation: "Ravensbourne University London",
    period: "2026 – 2027",
    summary:
      "Representing MSc Business & Data Analytics cohorts in academic governance, feedback loops, and student leadership forums.",
  },
  {
    id: "gravitas-ir",
    title: "Special Event Manager — International Relations",
    organisation: "graVITas, VIT University",
    period: "Aug – Oct 2025",
    metric: { value: "30", label: "Team led" },
    summary:
      "Directed a 30-member committee managing international university partnerships and multi-institution stakeholder coordination.",
  },
  {
    id: "riviera-guest-care",
    title: "Special Event Manager — Special Guest Care",
    organisation: "Riviera, VIT University",
    period: "Jan – Mar 2025",
    metric: { value: "25", label: "Team led" },
    summary:
      "Selected from 20+ candidates to lead a 25-member hospitality and operations team alongside senior university leadership.",
  },
];

export type CapabilityGroup = {
  id: string;
  title: string;
  items: string[];
};

export const capabilities: CapabilityGroup[] = [
  {
    id: "product",
    title: "Product & Strategy",
    items: [
      "Product Ownership & Roadmapping",
      "Agile / Scrum & Sprint Planning",
      "SLA & Risk Governance",
      "Stakeholder Alignment",
    ],
  },
  {
    id: "analytics",
    title: "Analytics & BI",
    items: [
      "Business Intelligence",
      "Data Analytics",
      "AS-IS / TO-BE Process Design",
      "Business Requirement Docs (BRDs)",
    ],
  },
  {
    id: "engineering",
    title: "Engineering & Tools",
    items: ["Java & Spring Boot", "JavaScript", "OpenCV & Python", "Jira & Confluence"],
  },
];

export type Recommendation = {
  id: string;
  name: string;
  role: string;
  quote: string;
};

export const recommendations: Recommendation[] = [
  {
    id: "irfan-ahmed",
    name: "Irfan Ahmed",
    role: "Founder @EyeInteractionLtd · Lecturer in Solent and Ulster University · UNICEF Award Recipient · IEEE Research Author",
    quote:
      "Prasam has the mindset of a true leader. He takes ownership, thinks independently and knows how to turn ideas into action. He brings out the best in people and isn't afraid to take on difficult challenges. I'd gladly work with him again.",
  },
  {
    id: "jay-prakash-das",
    name: "Jay Prakash Das",
    role: "Engineering/Software Development Manager · Registered Scrum Master™ (RSM) · Digital Transformation, Service Delivery & Operation · Solution Architect",
    quote:
      "I had the opportunity to work with Prasam, who demonstrated excellent analytical skills and the ability to collaborate effectively with various stakeholders to address their pain points. As an intern team member in the IT department at Ncell, he successfully digitized the manual GDN (Goods Dispatch Note) process...",
  },
  {
    id: "abhishek-shrestha",
    name: "Abhishek Krishna Shrestha",
    role: "Research Lead",
    quote:
      "Prasam was great to work with, a person with good energy and even better at coming up with ideas for creative problems. Excelled at maintaining relations and managing tasks.",
  },
];

export const languages = [
  { name: "Nepali", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "Hindi", level: "Proficient" },
] as const;

export type NavItem = { id: string; label: string };

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "recommendations", label: "Endorsements" },
  { id: "contact", label: "Contact" },
];
