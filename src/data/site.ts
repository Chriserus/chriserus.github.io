export const SITE_URL = 'https://chriserus.com';

export const person = {
  name: 'Krzysztof Borowiecki',
  jobTitle: 'Senior Fullstack Engineer (Java, TypeScript) with blockchain',
  location: 'Wrocław, Poland',
  experienceLine: '8+ years of commercial experience since 2018',
  summary:
    'Builds enterprise backends and web apps with Java/Spring Boot and React/TypeScript, plus smart contracts and Web3 tooling. Uses AI-assisted engineering workflows and coding agents across development, code review, and self-hosted automation.',
  independentLine: 'Independent B2B software engineer (ChriserusSoftware) since 2021.',
  linkedin: 'https://www.linkedin.com/in/krzysztof-borowiecki',
  github: 'https://github.com/Chriserus',
} as const;

export const meta = {
  title: 'Krzysztof Borowiecki - Senior Fullstack Engineer',
  description:
    'Senior Fullstack Engineer (Java, TypeScript) with blockchain and AI-assisted workflows. Enterprise backends, web apps, Web3, and agent automation. Based in Wrocław, Poland.',
} as const;

export type SkillGroup = {
  id: string;
  label: string;
  command: string;
  skills: readonly string[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    id: 'backend',
    label: 'Backend',
    command: 'skills --group backend',
    skills: [
      'Java',
      'Spring Boot',
      'Microservices',
      'REST',
      'PostgreSQL',
      'Node.js',
      'Kafka',
      'RabbitMQ',
      'Hibernate',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    command: 'skills --group frontend',
    skills: ['React', 'TypeScript', 'Redux', 'Vue', 'Angular'],
  },
  {
    id: 'cloud',
    label: 'Cloud and DevOps',
    command: 'skills --group cloud',
    skills: ['AWS', 'Docker', 'Jenkins'],
  },
  {
    id: 'web3',
    label: 'Web3',
    command: 'skills --group web3',
    skills: ['Solidity', 'smart contracts', 'Web3j'],
  },
  {
    id: 'practices',
    label: 'Practices',
    command: 'skills --group practices',
    skills: ['Scrum/Kanban', 'tech lead and mentoring', 'testing with Selenium/Cucumber'],
  },
  {
    id: 'ai',
    label: 'AI and tooling',
    command: 'skills --group ai',
    skills: [
      'AI-assisted development',
      'coding agents',
      'MCP integrations',
      'LLM workflow automation',
    ],
  },
];

export type CaseStudy = {
  slug: string;
  title: string;
  kind: string;
  href: string;
  summary: string;
  seoDescription: string;
};

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: 'smart-home',
    title: 'Self-hosted smart-home platform',
    kind: 'Personal project',
    href: '/work/smart-home/',
    summary:
      'Home Assistant core with Frigate NVR, ESPHome devices, a Proxmox host, UniFi networking, Zigbee and Shelly devices, external uptime monitoring, e-ink dashboards, and AI agents assisting with operations.',
    seoDescription:
      'Personal self-hosted smart-home platform: Home Assistant, Frigate NVR, ESPHome, Proxmox, UniFi, Zigbee and Shelly, uptime monitoring, e-ink dashboards, and AI agents.',
  },
  {
    slug: 'web3',
    title: 'Open-source Web3 contributions',
    kind: 'Open source',
    href: '/work/web3/',
    summary:
      '200+ merged pull requests across Chain4Travel\'s Camino ecosystem, CryptoBlades and aptos-core, plus Home Assistant community integrations. Older finished Web3 work includes Riveted Technology, CryptoBlades, and Chain4Travel.',
    seoDescription:
      'Open-source Web3 contributions: 200+ merged pull requests across Camino, CryptoBlades, aptos-core, and Home Assistant community integrations.',
  },
];

export type ExperienceCard = {
  domain: string;
  body: string;
};

export const experienceCards: readonly ExperienceCard[] = [
  {
    domain: 'Product SaaS',
    body: 'Built and extended a public safety incident and crisis management product, including modules such as customizable forms and mobile event management, using React, Java and Spring Boot. Took part in software design and architecture decisions for microservices and web applications, and implemented and maintained new features.',
  },
  {
    domain: 'Blockchain and dApps',
    body: 'Architected and developed full stack blockchain applications that combined Solidity smart contracts with frontend and backend services, using TypeScript, React, Node.js, AWS and REST. As Tech Lead at Riveted Technology, led work on a large play to earn Web3 game on Binance Smart Chain, including smart contract features and application work that talked to contracts and backend services; at Chain4Travel, built frontend libraries for the Camino chain and added features to and maintained Camino Wallet.',
  },
];

export const education = [
  'AWS Certified Developer, Associate (2021)',
  'Domain Driven Design (Bottega, 2019)',
  'BSc Eng. in Electronics, Wrocław University of Science and Technology',
  'Studied Applied Computer Science (master\'s programme), Warsaw University of Technology',
] as const;

export const languages = [
  { name: 'Polish', level: 'native' },
  { name: 'English', level: 'C1' },
  { name: 'German', level: 'B1' },
] as const;

export const nav = [
  { href: '/#skills', label: 'Skills' },
  { href: '/#work', label: 'Work' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#education', label: 'Education' },
] as const;
