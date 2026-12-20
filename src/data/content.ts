import { TECH, type TechItem } from './techCatalog';
import accentureLogo from '../assets/company/accenture.svg';
import jeonsoftLogo from '../assets/company/jeonsoft.svg';

export type TechGroup = {
  label: string;
  items: TechItem[];
};

export type Job = {
  company: string;
  mark: 'ac' | 'je';
  url: string;
  logo: string;
  logoAlt: string;
  dates: string;
  title: string;
  highlights: string[];
  stack: TechGroup[];
};

export const jobs: Job[] = [
  {
    company: 'Accenture',
    mark: 'ac',
    url: 'https://www.accenture.com/',
    logo: accentureLogo,
    logoAlt: 'Accenture logo',
    dates: 'Nov 2025 – Aug 2026',
    title: 'Custom Software Engineer Senior Analyst',
    highlights: [
      'Customized features in a multi-tenant Ruby on Rails application to meet different client requirements.',
      'Fixed application bugs, wrote RSpec tests, and participated in code reviews.',
    ],
    stack: [
      { label: 'Languages', items: [TECH.ruby, TECH.javascript, TECH.typescript] },
      { label: 'Frontend', items: [TECH.html, TECH.css, TECH.react, TECH.nextjs, TECH.haml] },
      { label: 'UI libraries', items: [TECH.materialUi, TECH.tailwind, TECH.bootstrap] },
      { label: 'Backend', items: [TECH.rails] },
      { label: 'Database', items: [TECH.postgresql] },
      { label: 'Cache & background jobs', items: [TECH.redis, TECH.sidekiq] },
      { label: 'Cloud & containers', items: [TECH.aws, TECH.docker] },
      { label: 'CI/CD automation', items: [TECH.buildkite] },
      { label: 'Deployment & monitoring', items: [TECH.rollbar] },
      { label: 'Automated testing', items: [TECH.rspec, TECH.playwright] },
      { label: 'Version control', items: [TECH.github] },
      { label: 'Development & review', items: [TECH.claudeCode, TECH.coderabbit] },
      { label: 'Planning & documentation', items: [TECH.jira, TECH.confluence] },
    ],
  },
  {
    company: 'Jeonsoft Corporation',
    mark: 'je',
    url: 'https://jeonsoft.com/',
    logo: jeonsoftLogo,
    logoAlt: 'JeonSoft logo',
    dates: 'Mar 2021 – Sep 2025',
    title: 'Software Developer',
    highlights: [
      'Built and maintained payroll, timekeeping, and employee self-service features for client workflows.',
      'Led a team of three developers, assigned tasks, and tracked progress through daily standups.',
    ],
    stack: [
      { label: 'Languages', items: [TECH.ruby, TECH.delphi] },
      { label: 'Frontend', items: [TECH.html, TECH.css, TECH.javascript] },
      { label: 'UI libraries', items: [TECH.webix, TECH.bootstrap] },
      { label: 'Backend', items: [TECH.nodejs, TECH.expressjs, TECH.rails] },
      { label: 'Database', items: [TECH.mssql] },
      { label: 'Infrastructure', items: [TECH.docker, TECH.tomcat] },
      { label: 'Version control', items: [TECH.sourcetree] },
      { label: 'Testing', items: [TECH.manualTesting] },
    ],
  },
];

export type Project = {
  name: string;
  description: string;
  ownership?: string;
  note?: string;
  demoVideo?: string;
  image: 'techhub' | 'devflow';
  tech: TechItem[];
  actions: {
    label: string;
    href: string;
    kind: 'primary' | 'secondary';
    icon: 'launch' | 'code' | 'server' | 'github';
  }[];
};

export const projects: Project[] = [
  {
    name: 'TechHub',
    description:
      'An online shop for laptops and PC components. Customers can browse products, manage their cart, check out, and track past orders.',
    ownership: 'I built TechHub end to end as a solo developer, with AI assistance, using React, Ruby on Rails, and PostgreSQL.',
    image: 'techhub',
    tech: [
      { ...TECH.react, name: 'React' },
      TECH.vite,
      TECH.tailwind,
      TECH.reactRouter,
      TECH.rails,
      TECH.postgresql,
      TECH.rspec,
      TECH.vitest,
    ],
    actions: [
      { label: 'Live demo', href: 'https://noel-llosa.vercel.app/', kind: 'primary', icon: 'launch' },
      { label: 'Frontend code', href: 'https://github.com/noel-0130/e-commerce-frontend', kind: 'secondary', icon: 'code' },
      { label: 'API code', href: 'https://github.com/noel-0130/e-commerce-backend', kind: 'secondary', icon: 'server' },
    ],
  },
  {
    name: 'DevFlow',
    description:
      'An issue tracker for software teams to organize work, assign tasks, and follow progress on a shared board.',
    ownership: 'I built DevFlow end to end as a solo developer, with AI assistance, using Next.js, NestJS, and PostgreSQL.',
    note: 'Watch the walkthrough without an account. Sign in to try the live app.',
    demoVideo: `${import.meta.env.BASE_URL}screenshots/DevFlow-Demo-389d40c.webm`,
    image: 'devflow',
    tech: [
      TECH.nextjs,
      { ...TECH.react, name: 'React' },
      TECH.typescript,
      TECH.tailwind,
      TECH.nodejs,
      TECH.nestjs,
      TECH.postgresql,
      TECH.prisma,
      TECH.socketIo,
      TECH.tiptap,
      TECH.jest,
      TECH.playwright,
      TECH.dockerCompose,
    ],
    actions: [
      { label: 'Open app', href: 'https://devflow-web-lyart.vercel.app/', kind: 'secondary', icon: 'launch' },
      { label: 'View source', href: 'https://github.com/noel-0130/noel-flow', kind: 'secondary', icon: 'github' },
    ],
  },
];

export const profile = {
  name: 'Noel Llosa',
  titleLines: ['Backend &', 'Full-Stack Developer'],
  status: 'Open to work',
  intro: 'I have 5 years of experience building business software, from payroll and timekeeping systems to multi-tenant web apps. I focus on backend development with Ruby on Rails.',
  email: 'noelllosa1998@gmail.com',
  github: 'https://github.com/noel-0130',
  linkedin: 'https://www.linkedin.com/in/noel-llosa-246563384/',
};

export const resume = {
  headline: 'Software Developer',
  profile:
    'Software developer with five years of experience building and maintaining business applications. I work with Ruby on Rails and JavaScript, customize software for clients, and have led a team of three developers.',
  experience: [
    {
      title: 'Accenture — Custom Software Engineer Senior Analyst',
      dates: 'November 2025 – August 2026',
      bullets: [
        'Customized features in a Ruby on Rails application for different tenants and fixed bugs.',
        'Wrote RSpec tests, reviewed code, and documented features in Confluence.',
        'Used Buildkite for automated builds and deployments and Rollbar for deployment and monitoring.',
      ],
    },
    {
      title: 'Jeonsoft Corporation — Software Developer',
      dates: 'March 2021 – September 2025',
      bullets: [
        'Developed payroll, timekeeping, and employee self-service features for client workflows.',
        'Improved the interface and resolved issues across payroll, timekeeping, and reports.',
        'Led three developers, assigned tasks, tracked progress through daily standups, and reported progress to management.',
        'Provided technical support and coordinated fixes for client issues.',
      ],
    },
  ],
  // Text-based skills preserved for the printable resume (per AGENTS.md).
  skills:
    'Ruby, JavaScript, SQL, Ruby on Rails, React, Next.js, Node.js, REST APIs, PostgreSQL, Microsoft SQL Server, Sidekiq, Redis, RSpec, Playwright, Git, Docker, AWS.',
  projects: [
    { name: 'TechHub', href: 'https://noel-llosa.vercel.app/', note: 'E-commerce storefront and Rails API' },
    { name: 'DevFlow', href: 'https://devflow-web-lyart.vercel.app/', note: 'Project management and issue tracking' },
  ],
  education: 'BS in Information Technology, Access Computer College – March 2020',
};
