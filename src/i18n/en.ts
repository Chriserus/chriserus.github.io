import type { Dictionary } from './types';

export const en: Dictionary = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  ogLocaleAlternate: 'pl_PL',
  skip: 'Skip to main content',
  languageNav: 'Language',
  themeToLight: 'Use light theme',
  themeToDark: 'Use dark theme',
  commandOpen: 'Open command palette',
  commandTitle: 'Command palette',
  commandPlaceholder: 'Type a command',
  commandEmpty: 'No matching commands',
  commandHint: 'Enter to run. Escape to close.',
  copyUrl: 'Copy page URL',
  copyUrlDone: 'Copied page URL',
  printPdf: 'Print or save PDF',
  help: 'Help',
  home: 'Home',
  backToWork: 'Back to selected work',
  readCase: 'Read case study',
  nextCase: 'Next case study',
  prevCase: 'Previous case study',
  overview: 'Overview',
  architecture: 'Logical architecture',
  architectureTitle: 'Logical architecture of the self-hosted smart-home platform',
  architectureDescription:
    'A generic layout: a Proxmox virtualisation host under Home Assistant core and Frigate NVR with object detection; ESPHome devices including Bluetooth proxies; Zigbee and Shelly devices; a UniFi network; e-ink dashboards; a Cloudflare Worker for external uptime monitoring; and AI agents assisting with operations. No addresses, hostnames, or security topology are shown.',
  architectureCaption:
    'Logical components only. No hostnames, addresses, camera placements, or security design.',
  contributionMap: 'Contribution map',
  contributionTitle: 'Open-source Web3 contribution map',
  contributionDescription:
    '200+ merged pull requests across Chain4Travel Camino ecosystem (wallet, SDK, suite), CryptoBlades and aptos-core, plus Home Assistant community integrations. Older finished Web3 work includes Riveted Technology, CryptoBlades, and Chain4Travel.',
  contributionCaption:
    'Contribution areas from published work. No extra project claims.',
  contribKicker: '200+ merged pull requests',
  olderWork: 'Older finished Web3 work',
  codeAndPrs: 'Code and pull requests:',
  notFoundTitle: 'Page not found',
  notFoundBody: 'That path is not on this site.',
  notFoundHint: 'Useful paths',
  returnHome: 'Return home',
  breadcrumbHome: 'Home',
  breadcrumbWork: 'Selected work',
  primaryNav: 'Primary',
  socialNav: 'Social profiles',
  newTab: '(opens in a new tab)',
  sectionLink: 'Link to this section',
  skillsHeading: 'Skills',
  workHeading: 'Selected work',
  experienceHeading: 'Experience',
  educationHeading: 'Education and certification',
  languagesHeading: 'Languages',
  metaTitleHome: 'Krzysztof Borowiecki - Senior Fullstack Engineer, Wrocław',
  metaDescriptionHome:
    'Senior Fullstack Engineer (Java, TypeScript) with blockchain. Enterprise backends, web apps, Web3, and AI-assisted workflows. Based in Wrocław, Poland.',
  metaTitleSmartHome: 'Self-hosted smart-home platform - Krzysztof Borowiecki',
  metaDescriptionSmartHome:
    'Self-hosted smart-home platform: Home Assistant, Frigate NVR, ESPHome, Proxmox, UniFi, Zigbee and Shelly, uptime monitoring, e-ink dashboards, and AI agents.',
  metaTitleWeb3: 'Open-source Web3 contributions - Krzysztof Borowiecki',
  metaDescriptionWeb3:
    'Open-source Web3 contributions: 200+ merged pull requests across Camino, CryptoBlades, aptos-core, and Home Assistant community integrations.',
  metaTitle404: 'Page not found on chriserus.com - Krzysztof Borowiecki',
  metaDescription404:
    'This page is not on chriserus.com. Return home for Krzysztof Borowiecki, Senior Fullstack Engineer (Java, TypeScript) with blockchain, in Wrocław, Poland.',
  jobTitle: 'Senior Fullstack Engineer (Java, TypeScript) with blockchain',
  location: 'Wrocław, Poland',
  experienceLine: '8+ years of commercial experience since 2018',
  summary:
    'Builds enterprise backends and web apps with Java/Spring Boot and React/TypeScript, plus smart contracts and Web3 tooling. Uses AI-assisted engineering workflows and coding agents across development, code review, and self-hosted automation.',
  independentLine: 'Independent B2B software engineer (ChriserusSoftware) since 2021.',
  smartHomeBody: [
    'A personal self-hosted smart-home platform. It is built around Home Assistant core, with Frigate NVR providing object detection, ESPHome devices (for example Bluetooth proxies), a Proxmox virtualisation host, and a segmented UniFi network.',
    'Field devices include Zigbee and Shelly hardware. External uptime monitoring runs via a Cloudflare Worker. e-ink dashboards show status, and AI agents assist with operations.',
    'This page describes logical building blocks only. It does not include addresses, hostnames, camera placements, or security design.',
  ],
  web3Intro:
    "200+ merged pull requests across Chain4Travel's Camino ecosystem (wallet, SDK, suite), CryptoBlades and aptos-core, plus Home Assistant community integrations.",
  web3Github: 'Code and pull requests:',
  olderWorkItems: [
    'Riveted Technology: Web3 game on BNB Smart Chain',
    'CryptoBlades',
    'Chain4Travel: Camino blockchain wallet and SDKs',
  ],
  archNodes: [
    { id: 'unifi', label: 'UniFi network', sub: 'segmented home network', soft: true },
    { id: 'eink', label: 'e-ink dashboards', sub: 'status displays' },
    { id: 'cf', label: 'Cloudflare Worker', sub: 'external uptime monitoring' },
    { id: 'esphome', label: 'ESPHome devices', sub: 'e.g. Bluetooth proxies' },
    { id: 'ha', label: 'Home Assistant core', sub: 'automation hub' },
    { id: 'frigate', label: 'Frigate NVR', sub: 'object detection' },
    { id: 'field', label: 'Zigbee and Shelly', sub: 'field devices' },
    { id: 'agents', label: 'AI agents', sub: 'assist with operations' },
    { id: 'proxmox', label: 'Proxmox virtualisation host', sub: 'runs the self-hosted services', soft: true },
  ],
  contribPrimary: [
    { label: 'Camino ecosystem', sub: 'wallet, SDK, suite' },
    { label: 'CryptoBlades', sub: 'merged pull requests' },
    { label: 'aptos-core', sub: 'merged pull requests' },
    { label: 'Home Assistant', sub: 'community integrations' },
  ],
  contribOlder: [
    { label: 'Riveted Technology', sub: 'Web3 game on BNB Smart Chain' },
    { label: 'CryptoBlades', sub: 'older finished work' },
    { label: 'Chain4Travel', sub: 'Camino wallet and SDKs' },
  ],
  skillGroups: [
    {
      id: 'backend',
      label: 'Backend',
      command: 'skills --group backend',
      skills: ['Java', 'Spring Boot', 'Microservices', 'REST', 'PostgreSQL', 'Node.js', 'Kafka', 'RabbitMQ', 'Hibernate'],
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
      skills: ['AI-assisted development', 'coding agents', 'MCP integrations', 'LLM workflow automation'],
    },
  ],
  caseStudies: [
    {
      slug: 'smart-home',
      title: 'Self-hosted smart-home platform',
      kind: 'Personal project',
      summary:
        'Home Assistant core with Frigate NVR, ESPHome devices, a Proxmox host, UniFi networking, Zigbee and Shelly devices, external uptime monitoring, e-ink dashboards, and AI agents assisting with operations.',
      seoDescription:
        'Personal self-hosted smart-home platform: Home Assistant, Frigate NVR, ESPHome, Proxmox, UniFi, Zigbee and Shelly, uptime monitoring, e-ink dashboards, and AI agents.',
      ogImageAlt: 'Self-hosted smart-home platform by Krzysztof Borowiecki',
    },
    {
      slug: 'web3',
      title: 'Open-source Web3 contributions',
      kind: 'Open source',
      summary:
        "200+ merged pull requests across Chain4Travel's Camino ecosystem, CryptoBlades and aptos-core, plus Home Assistant community integrations. Older finished Web3 work includes Riveted Technology, CryptoBlades, and Chain4Travel.",
      seoDescription:
        'Open-source Web3 contributions: 200+ merged pull requests across Camino, CryptoBlades, aptos-core, and Home Assistant community integrations.',
      ogImageAlt: 'Open-source Web3 contributions by Krzysztof Borowiecki',
    },
  ],
  experienceCards: [
    {
      domain: 'Product SaaS',
      body: 'Built and extended a public safety incident and crisis management product, including modules such as customizable forms and mobile event management, using React, Java and Spring Boot. Took part in software design and architecture decisions for microservices and web applications, and implemented and maintained new features.',
    },
    {
      domain: 'Blockchain and dApps',
      body: 'Architected and developed full stack blockchain applications that combined Solidity smart contracts with frontend and backend services, using TypeScript, React, Node.js, AWS and REST. As Tech Lead at Riveted Technology, led work on a large play to earn Web3 game on Binance Smart Chain, including smart contract features and application work that talked to contracts and backend services; at Chain4Travel, built frontend libraries for the Camino chain and added features to and maintained Camino Wallet.',
    },
  ],
  education: [
    'AWS Certified Developer, Associate (2021)',
    'Domain Driven Design (Bottega, 2019)',
    'BSc Eng. in Electronics, Wrocław University of Science and Technology',
    "Studied Applied Computer Science (master's programme), Warsaw University of Technology",
  ],
  languages: [
    { name: 'Polish', level: 'native' },
    { name: 'English', level: 'C1' },
    { name: 'German', level: 'B1' },
  ],
  nav: [
    { id: 'skills', hash: '#skills', label: 'Skills' },
    { id: 'work', hash: '#work', label: 'Work' },
    { id: 'experience', hash: '#experience', label: 'Experience' },
    { id: 'education', hash: '#education', label: 'Education' },
  ],
  paletteGroups: {
    nav: 'Navigate',
    work: 'Case studies',
    links: 'Profiles',
    actions: 'Actions',
  },
};
