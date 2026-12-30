// Resume data — single source of truth for /doctor
//
// Every rendering of the resume reads from this file:
//   - src/pages/doctor.astro        → the on-screen UI and the print/PDF layout
//   - src/pages/doctor.astro        → schema.org JSON-LD for AI crawlers and search engines
//   - src/pages/doctor/resume.txt.ts → the plain-text version for LLM crawlers and ATS parsers
//
// Editing anything here updates all three. Keep bullets quantified and written
// with the vocabulary real job descriptions use — applicant tracking systems
// score on keyword-in-context, not on keyword lists.

export interface ContactChannel {
  label: string;
  value: string;
  href?: string;
  icon: string;
  /** Include in the machine-readable contact block. */
  machine?: boolean;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

/** A titled run of bullets, for roles with enough detail to need sub-headings. */
export interface BulletGroup {
  label: string;
  bullets: string[];
}

export interface Experience {
  company: string;
  title: string;
  location: string;
  /** Human-readable range, e.g. "Dec 2023 – Present". */
  period: string;
  /** ISO-8601 dates for <time> elements and JSON-LD. */
  startDate: string;
  endDate: string | null;
  /** One-line scope statement — gives an AI reader the context before the bullets. */
  scope: string;
  /** Use either a flat list or titled groups. */
  bullets?: string[];
  groups?: BulletGroup[];
}

export interface Project {
  name: string;
  tagline: string;
  url?: string;
  tech: string[];
  bullets: string[];
}

export interface Education {
  degree: string;
  field: string;
  school: string;
  location: string;
  year: string;
}

export interface Certification {
  name: string;
  detail: string;
  issuer: string;
}

export interface Metric {
  value: string;
  label: string;
  /** Marks the experience figure, which the page also refreshes in the browser. */
  isYears?: boolean;
}

/** First month of professional work. Every "years of experience" figure is counted from here. */
export const CAREER_START = { year: 2017, month: 11 } as const;

/** Whole years completed since CAREER_START. */
export function yearsOfExperience(now: Date = new Date()): number {
  const beforeAnniversary = now.getMonth() + 1 < CAREER_START.month;
  return now.getFullYear() - CAREER_START.year - (beforeAnniversary ? 1 : 0);
}

const yearsLabel = `${yearsOfExperience()}+`;

export const profile = {
  name: 'Saket Sharma',
  nickname: 'Cliff Waters',
  headline: 'Senior Full Stack Software Engineer',
  /** Title string tuned for ATS title-matching — mirrors how these roles are posted. */
  targetTitles: [
    'Senior Software Engineer',
    'Senior Java Developer',
    'Senior Full Stack Developer',
    'Backend Engineer',
    'Staff Software Engineer',
  ],
  specialty: 'Java · Spring Boot · Microservices · React · AWS',
  yearsExperience: yearsLabel,
  location: 'United States',
  locationCountry: 'US',
  email: 'saket87@live.com',
  github: 'https://github.com/doctor69',
  githubHandle: 'doctor69',
  resumeUrl: 'https://leadtrade.app/doctor',
  plainTextUrl: 'https://leadtrade.app/doctor/resume.txt',
  photo: '/saket-photo.jpg',
} as const;

export const contactChannels: ContactChannel[] = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: '✉', machine: true },
  { label: 'GitHub', value: `github.com/${profile.githubHandle}`, href: profile.github, icon: '⌨', machine: true },
  { label: 'Portfolio', value: 'leadtrade.app', href: 'https://leadtrade.app', icon: '◈', machine: true },
  { label: 'Location', value: profile.location, icon: '📍', machine: true },
];

/** Headline numbers. Each one is restated inside an experience bullet so it survives parsing. */
export const metrics: Metric[] = [
  { value: yearsLabel, label: 'Years Engineering', isYears: true },
  { value: '29+', label: 'Services & UIs Migrated' },
  { value: '21', label: 'Spring Boot Projects Unified' },
  { value: '100K+', label: 'Daily Users Served' },
];

export const summary: string[] = [
  'Senior Full Stack Software Engineer with <strong><span data-years>' + yearsLabel + '</span> years</strong> building and scaling enterprise-grade distributed systems in payments and financial services, using <strong>Java (8–21), Spring Boot, microservices, React, TypeScript, and AWS</strong>.',
  'Led the migration of <strong>29+ services, batch jobs, and UIs</strong> to GitHub and an enterprise <strong>CI/CD platform</strong> while keeping existing deployments unaffected.',
  'Led <strong>monolith-to-microservices modernization</strong> of 8 J2EE applications with Spring Boot, Docker, and Kubernetes — cutting deployment time from <strong>4 hours to 15 minutes</strong>.',
  'Builds <strong>near-real-time authorization analytics, threshold alerts, and transaction-investigation tools</strong> for card issuers and acquirers worldwide on Java 17/21, Spring Boot, and Oracle.',
  'Hands-on across the full stack and the full lifecycle: <strong>relational and NoSQL data modeling</strong> (Oracle, PostgreSQL, DB2, MongoDB, Redis), <strong>CI/CD automation</strong> (Jenkins, GitHub Actions, Terraform), and <strong>observability</strong> (Splunk).',
  'Mentors engineers, drives code review and secure-by-default standards, and partners directly with product and risk stakeholders in <strong>Agile/Scrum</strong> delivery.',
];

/**
 * Visible keyword band rendered near the top of the resume.
 *
 * This replaces the invisible keyword-stuffing block the page used to carry.
 * Hidden text is treated as manipulation by modern ATS vendors and by Google's
 * spam policies; visible, well-formed competencies are parsed just as reliably
 * and carry no penalty.
 */
export const coreCompetencies: string[] = [
  'Java 21 / Java 17 / Java 8',
  'Spring Boot 3.x & Spring Cloud',
  'Microservices Architecture',
  'RESTful API Design',
  'Apache Kafka / Event-Driven Systems',
  'Amazon Web Services (AWS)',
  'Docker & Kubernetes',
  'React 18 & TypeScript',
  'Distributed Systems & Scalability',
  'SQL & NoSQL Data Modeling',
  'CI/CD & DevOps Automation',
  'OAuth2 / JWT / Application Security',
  'Performance Tuning & Caching',
  'Test-Driven Development (TDD)',
  'Payments & Financial Services Domain',
  'Agile / Scrum Delivery',
  'Technical Mentorship & Code Review',
];

/** Domain keywords — recruiters and ATS filters screen on industry as well as stack. */
export const domains: string[] = [
  'Payments & Card Networks',
  'Financial Services',
  'Brokerage & Trading Systems',
  'Enterprise SaaS',
];

/** Spoken languages — a standard ATS field. */
export const spokenLanguages: string[] = ['English (Professional)'];

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Java 8–21', 'TypeScript', 'JavaScript (ES2023)', 'Python', 'C#', 'SQL / PL-SQL'],
  },
  {
    label: 'Backend & Frameworks',
    items: [
      'Spring Boot 3.x',
      'Spring Cloud',
      'Spring Security',
      'Spring WebFlux',
      'Spring Data JPA',
      'Hibernate',
      'Node.js',
      '.NET Core',
    ],
  },
  {
    label: 'Frontend',
    items: ['React 18', 'Next.js 14', 'Redux Toolkit', 'Astro', 'Tailwind CSS', 'Material-UI', 'Storybook'],
  },
  {
    label: 'APIs & Messaging',
    items: [
      'REST',
      'gRPC',
      'Apache Kafka',
      'RabbitMQ',
      'JMS / IBM MQ',
      'WebSockets',
      'OAuth2 / OIDC / JWT',
      'OpenAPI / Swagger',
    ],
  },
  {
    label: 'Databases',
    items: ['Oracle 19c', 'PostgreSQL', 'MongoDB', 'Redis', 'IBM DB2', 'MySQL', 'DynamoDB'],
  },
  {
    label: 'Cloud & DevOps',
    items: [
      'AWS (EC2, S3, Lambda, ECS, RDS)',
      'Docker',
      'Kubernetes',
      'Terraform',
      'Jenkins',
      'GitHub Actions',
      'Cloudflare Pages',
      'Splunk',
    ],
  },
  {
    label: 'AI & Modern Stack',
    items: ['Anthropic Claude API', 'LLM Prompt Engineering', 'Retrieval-Augmented Generation', 'Supabase', 'Alpaca Markets API'],
  },
  {
    label: 'Testing & Quality',
    items: ['JUnit 5', 'Mockito', 'Testcontainers', 'Jest', 'Selenium', 'SonarQube', 'OWASP Dependency-Check'],
  },
  {
    label: 'Practices',
    items: ['Agile / Scrum', 'TDD / BDD', 'CI/CD', 'Domain-Driven Design', 'Design Patterns', 'SOLID', 'Code Review'],
  },
  {
    label: 'Tools',
    items: ['IntelliJ IDEA', 'VS Code', 'Git / GitFlow', 'Maven', 'Gradle', 'Jira', 'Confluence'],
  },
];

export const experience: Experience[] = [
  {
    company: 'Mastercard',
    title: 'Senior Software Developer',
    location: 'St. Louis, MO',
    period: 'Dec 2023 – Present',
    startDate: '2023-12-01',
    endDate: null,
    scope:
      'Engineer on Mastercard’s issuer and acquirer insights products, delivering near-real-time authorization analytics, threshold alerts, fraud early-detection, and transaction-investigation tools to card issuers and acquirers worldwide.',
    groups: [
      {
        label: 'Platform Modernization & CI/CD',
        bullets: [
          'Led the <strong>Bitbucket → GitHub and on-prem Jenkins (Chef Habitat) → enterprise CI/CD platform migration</strong> for <strong>29+ services, batch jobs, and UIs</strong>: inventoried technical assets, authored batch migration configs for 25+ repositories in 3 waves, and rebuilt pipelines while keeping existing deployments unaffected.',
          'Wrote a <strong>Python branch-hygiene tool</strong> that audited merged, stale, and empty branches across the product’s repositories and safely pruned them to meet migration limits.',
          'Migrated acquirer APIs, UI, Apache web tier, and a shared common service from a legacy multi-tenant platform to <strong>dedicated product infrastructure</strong> across development, staging, pre-production, and production data centers (Chef nodes, Habitat packages, service configs), upgrading them to Java 17 along the way.',
          'Upgraded services and batch jobs from <strong>Java 8 to Java 17 and Java 21</strong>, then packaged the process as a reusable GitHub Copilot migration skill contributed to an internal engineering skills repository.',
          'Moved three <strong>React micro-frontends</strong> (acquirer dashboard, issuer authentication, issuer tokenization) to a “build once, deploy anywhere” model with runtime, environment-agnostic configuration injection.',
          'Integrated an <strong>enterprise risk-and-compliance gate</strong> into issuer and acquirer Jenkins pipelines and fixed cross-repo build/test failures (H2 SQL compatibility, dependency conflicts) to restore green CI.',
          'Designed <strong>zero-downtime deployments</strong> for batch services by cross-hosting issuer and acquirer batches on each other’s servers during rollouts.',
          'Provisioned <strong>Pivotal Cloud Foundry</strong> orgs and spaces for issuer and acquirer batch workloads and deployed the team’s Python (pytest / Selenium) UI and batch test-automation suite to PCF through Jenkins.',
          'Built <strong>internal developer tools</strong>: a local Jenkins build-trigger UI spanning three Jenkins controllers and a live migration-status dashboard tracking every service’s progress.',
        ],
      },
      {
        label: 'Feature Development (Java / Spring Boot / Oracle)',
        bullets: [
          'Delivered <strong>Free vs. Premium entitlements</strong> for acquirers across five services (user profile, common service, dataset, notification, and insights APIs), enforcing function-based access control on alert, threshold, and investigation endpoints.',
          'Built issuer <strong>Custom Alerts APIs</strong> (alert management, alert-notes thresholds, and notification counts that include custom alerts) alongside threshold endpoints, “within”-operator alert sentences, default email-notification preferences (with data migration for existing users), universal filters, and Top-10 decline/approval reason-code datasets.',
          'Owned acquirer <strong>premium-upgrade flows</strong> (member-level upgrade API, premium subscription records, standard-alert threshold restrictions) and coordinated versioned releases of the shared user-profile library and its dependent services.',
          'Extended <strong>issuer dataset queries</strong> (Java 17) with responder, product-type, country, and BIN filters across throughput, approval, alert, and Top-5 acquirer aggregates, including cached query paths.',
          'Consolidated <strong>data-warehouse schema handling across 21 Spring Boot projects</strong> behind a shared utility, removing hard-coded schema references and simplifying environment promotion; led the cutover to new data-warehouse service names and authored Oracle DDL for new tables.',
          'Implemented <strong>MDES tokenization observability</strong> logic for acquirer aggregate batches and detailed datasets.',
          'Built <strong>WireMock-based API mocks</strong> (including a 38-endpoint payments-intelligence API) so UI and integration teams could develop before backends existed.',
          'Used <strong>Redis</strong> in one of the insights applications.',
        ],
      },
      {
        label: 'Security, Reliability & Production Support',
        bullets: [
          'Migrated issuer and acquirer APIs and batches to <strong>TLS 1.2/1.3</strong> on new ports, converted JKS keystores to PKCS12, and sourced secrets from HashiCorp Vault.',
          'Planned and executed <strong>production database credential rotation for 20+ services and batches</strong>: coordinated with operations, sequenced service shutdowns, updated Vault mappings, and redeployed through config pipelines across non-prod, pre-production, and production.',
          'Remediated <strong>Checkmarx CxOne and GitHub Advanced Security (Dependabot)</strong> SAST/SCA findings across services and shared libraries, resolving the <strong>large majority of High/Critical dependency CVEs</strong>, fixing injection and sensitive-data logging issues, adding security headers, and introducing a local OSV-based SCA gate.',
          'Hardened <strong>Linux infrastructure through Chef</strong>: automated monthly OS-patching schedules, rolled out EDR agents and SELinux across lower environments, and onboarded new servers for patching through production.',
          'Rolled out an <strong>enterprise logging standard</strong> (MDC context, AOP logging) and log-retention/purge policies across ~25 services and batches; raised SonarQube new-code coverage to meet the <strong>80% quality gate</strong>.',
          'Served as <strong>Level-3 on-call support</strong>: fixed a production daylight-saving-time defect in a near-real-time aggregates batch, resolved alert-generation defects tied to member-identifier mapping and a UI deployment-permission incident, and wrote root-cause analyses.',
        ],
      },
      {
        label: 'Legacy Migration, Developer Experience & AI Enablement',
        bullets: [
          'Migrated a <strong>transaction-investigation backend from .NET Core to Spring Boot 4 / Java 21</strong> (OpenAPI/Swagger, AOP logging) while keeping the Angular front end compatible.',
          'Built a <strong>local integration harness</strong>: a one-command Docker Compose / dev-container environment that runs ~10 services across 11 repositories offline against a seeded local Oracle container, replacing manual multi-repo setup and VPN dependence; documented it on Confluence for team-wide use.',
          'Wired an <strong>AI chatbot</strong> service and UI to Databricks with SAML authentication, and resolved CORS and port-mapping issues across the stack.',
          'Built a <strong>payments-intelligence stakeholder demo platform</strong> (unified ops console, dual portals, OpenAPI contracts), distributed as a desktop app via Electron.',
          'Authored <strong>AI agent skills, prompts, and context packs</strong> for the team, including spec-driven sprint planning artifacts and a GitHub Copilot CLI demo, and ran an AWS cloud-migration analysis spike.',
        ],
      },
    ],
  },
  {
    company: 'Visa',
    title: 'Java Full Stack Software Developer',
    location: 'Austin, TX',
    period: 'Sep 2022 – Nov 2023',
    startDate: '2022-09-01',
    endDate: '2023-11-30',
    scope:
      'Modernized legacy payment applications into containerized Spring Boot services and hardened authentication for PCI-DSS compliance.',
    bullets: [
      'Spearheaded <strong>legacy modernization</strong> of 8 monolithic J2EE applications into Spring Boot microservices, collapsing deployment time from <strong>4 hours to 15 minutes</strong>.',
      'Delivered <strong>20+ RESTful APIs</strong> with layered validation, standardized error contracts, and Springdoc-OpenAPI documentation adopted as the team reference.',
      'Owned the <strong>containerization strategy</strong> — authored Docker images and Kubernetes manifests for 12 microservices with liveness/readiness probes and horizontal auto-scaling.',
      'Built a <strong>secure authentication framework</strong> (SSO, LDAP, OAuth2, MFA) for <strong>50K+ concurrent users</strong> and automated SSL/TLS certificate rotation to maintain <strong>PCI-DSS compliance</strong>.',
      'Introduced <strong>asynchronous processing</strong> with Spring <code>@Async</code>, CompletableFuture, and durable message queues across payment workflows, raising throughput <strong>60%</strong>.',
      'Worked on an application that consumed <strong>Apache Kafka</strong> events as a listener.',
      'Drove quality to <strong>85%+ code coverage</strong> with JUnit 5, Mockito, and consumer-driven contract tests, retiring <strong>40% of technical debt</strong> through SonarQube-guided refactoring.',
    ],
  },
  {
    company: 'State Street Corporation',
    title: 'Java Full Stack Software Developer',
    location: 'Quincy, MA',
    period: 'Nov 2017 – Feb 2022',
    startDate: '2017-11-01',
    endDate: '2022-02-28',
    scope:
      'Full-stack delivery for institutional financial platforms — Spring APIs, reactive services, and a React design system replacing legacy front ends.',
    bullets: [
      'Designed <strong>enterprise REST APIs</strong> on Spring MVC and Spring Boot serving <strong>100K+ daily active users</strong> across multiple regions and time zones.',
      'Led <strong>front-end modernization</strong> from legacy Adobe Flex to <strong>React 18 with TypeScript, Redux, and Material-UI</strong>, improving page load times <strong>65%</strong> and user satisfaction <strong>40%</strong>.',
      'Built <strong>reactive, non-blocking services</strong> with Spring WebFlux and Project Reactor, increasing concurrent request capacity <strong>200%</strong> on the same hardware.',
      'Created a <strong>reusable component library</strong> of 50+ Storybook-documented React components, cutting feature development time <strong>30%</strong> across four teams.',
      'Delivered <strong>real-time market features</strong> over WebSockets and Server-Sent Events for live pricing, trade notifications, and threshold alerts.',
      'Integrated <strong>JMS / IBM MQ</strong> for asynchronous service-to-service messaging with request-reply correlation, timeout handling, and exponential-backoff retries.',
      'Worked on an application that consumed <strong>Apache Kafka</strong> events as a listener.',
      'Established <strong>Jenkins CI/CD</strong> with Maven builds, automated regression suites, and blue-green deployments; migrated the codebase from SVN to Git with a GitFlow branching model.',
    ],
  },
];

export const achievements: string[] = [
  'Led a CI/CD platform migration for <strong>29+ services, batch jobs, and UIs</strong> with existing deployments unaffected.',
  'Upgraded services and batch jobs from <strong>Java 8 to 17 and 21</strong> and packaged the process as a reusable GitHub Copilot skill.',
  'Consolidated data-warehouse schema handling across <strong>21 Spring Boot projects</strong> behind one shared utility.',
  'Migrated a transaction-investigation backend from <strong>.NET Core to Spring Boot 4 / Java 21</strong>.',
  'Built a one-command local environment running <strong>~10 services across 11 repositories</strong> offline.',
  'Raised SonarQube new-code coverage to meet the <strong>80% quality gate</strong>.',
];

export const projects: Project[] = [
  {
    name: 'LEADTRADE',
    tagline: 'Social Mirror-Trading Platform',
    url: 'https://leadtrade.app',
    tech: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Alpaca Markets API', 'Cloudflare Pages', 'PWA'],
    bullets: [
      'Built an institutional-grade trading platform that mirrors elite traders’ portfolios in real time through the Alpaca Markets brokerage API.',
      'Designed a global leaderboard engine with live rankings, win-rate analytics, and performance-attribution dashboards.',
      'Enforced row-level security in Supabase alongside OAuth2 authentication and zero-trust API access from Cloudflare edge workers.',
      'Shipped as an offline-capable progressive web app, holding sub-2s mobile load times via Astro’s island architecture.',
    ],
  },
  {
    name: 'JobHunt.ai',
    tagline: 'AI-Powered Job Application Assistant',
    tech: ['Anthropic Claude API', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    bullets: [
      'Engineered an AI assistant that tailors resumes and cover letters to a target job description using the Claude API with structured prompt chaining.',
      'Built keyword-match scoring that benchmarks resume alignment against ATS requirements, lifting user interview callback rates.',
      'Persisted application history and AI-generated drafts in Supabase with per-user row-level security for multi-device access.',
    ],
  },
  {
    name: 'Cinecraft',
    tagline: 'AI Cinematic Content Creation Tool',
    tech: ['Anthropic Claude API', 'React', 'TypeScript', 'Tailwind CSS'],
    bullets: [
      'Created an AI screenwriting tool generating scene breakdowns, shot lists, and dialogue from cinematic style presets.',
      'Implemented a multi-turn refinement flow supporting genre-specific tone, pacing, and consistent character voice.',
      'Built an export pipeline producing industry-standard, Final Draft-compatible screenplay files from AI-generated content.',
    ],
  },
  {
    name: 'Predix',
    tagline: 'AI Prediction & Analytics Platform',
    url: 'https://predix.vip',
    tech: ['React', 'TypeScript', 'AI/ML APIs', 'Supabase', 'Tailwind CSS'],
    bullets: [
      'Developed a predictive analytics dashboard surfacing AI-generated forecasts with confidence scoring over user-defined datasets.',
      'Unified multiple AI/ML model APIs behind a single adapter layer, enabling model-agnostic predictions and A/B comparison views.',
      'Built real-time pipelines on Supabase Realtime subscriptions for live prediction updates and alert notifications.',
    ],
  },
];

export const education: Education[] = [
  {
    degree: 'Associate Degree',
    field: 'Computer Science',
    school: 'Quincy College',
    location: 'Quincy, MA',
    year: '2010',
  },
];

export const certifications: Certification[] = [
  {
    name: 'FAA Certified Remote Pilot',
    detail: 'Part 107 — Unmanned Aircraft Systems',
    issuer: 'Federal Aviation Administration',
  },
];

/** A role's bullets as titled groups; a flat list becomes one group with no label. */
export function bulletGroups(job: Experience): BulletGroup[] {
  return job.groups ?? [{ label: '', bullets: job.bullets ?? [] }];
}

/** Strips the inline <strong>/<code> markup used by the HTML renderer. */
export function toPlainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}
