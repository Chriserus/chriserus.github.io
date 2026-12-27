export type Locale = 'en' | 'pl';

export type SkillGroupCopy = {
  id: string;
  label: string;
  command: string;
  skills: readonly string[];
};

export type WorkSlug = 'smart-home' | 'web3' | 'java-backend';

export type CaseStudyCopy = {
  slug: WorkSlug;
  title: string;
  kind: string;
  summary: string;
  seoDescription: string;
  ogImageAlt: string;
};

export type ExperienceCopy = {
  domain: string;
  body: string;
};

export type ArchNode = {
  id: string;
  label: string;
  sub: string;
  soft?: boolean;
};

export type StackItem = {
  label: string;
  detail: string;
};

export type Dictionary = {
  htmlLang: Locale;
  ogLocale: 'en_US' | 'pl_PL';
  ogLocaleAlternate: 'en_US' | 'pl_PL';
  skip: string;
  languageNav: string;
  themeToLight: string;
  themeToDark: string;
  commandOpen: string;
  commandTitle: string;
  commandPlaceholder: string;
  commandEmpty: string;
  commandHint: string;
  copyUrl: string;
  copyUrlDone: string;
  printPdf: string;
  help: string;
  home: string;
  backToWork: string;
  readCase: string;
  nextCase: string;
  prevCase: string;
  overview: string;
  architecture: string;
  architectureTitle: string;
  architectureDescription: string;
  architectureCaption: string;
  contributionMap: string;
  contributionTitle: string;
  contributionDescription: string;
  contributionCaption: string;
  contribKicker: string;
  olderWork: string;
  codeAndPrs: string;
  notFoundTitle: string;
  notFoundBody: string;
  notFoundHint: string;
  returnHome: string;
  breadcrumbHome: string;
  breadcrumbWork: string;
  primaryNav: string;
  socialNav: string;
  newTab: string;
  sectionLink: string;
  skillsHeading: string;
  workHeading: string;
  experienceHeading: string;
  educationHeading: string;
  languagesHeading: string;
  recommendationsHeading: string;
  recommendationsKicker: string;
  recommendationsNote: string;
  recommendationsShowAll: string;
  recommendationsShowFewer: string;
  recommendationsLinkedIn: string;
  recommendationTeammate: string;
  recommendationManaged: string;
  downloadCv: string;
  metaTitleHome: string;
  metaDescriptionHome: string;
  metaTitleSmartHome: string;
  metaDescriptionSmartHome: string;
  metaTitleWeb3: string;
  metaDescriptionWeb3: string;
  metaTitleJavaBackend: string;
  metaDescriptionJavaBackend: string;
  metaTitle404: string;
  metaDescription404: string;
  jobTitle: string;
  location: string;
  experienceLine: string;
  summary: string;
  independentLine: string;
  smartHomeBody: readonly string[];
  web3Intro: string;
  web3Github: string;
  olderWorkItems: readonly string[];
  archNodes: readonly ArchNode[];
  contribPrimary: readonly { label: string; sub: string }[];
  contribOlder: readonly { label: string; sub: string }[];
  javaBackendBody: readonly string[];
  javaArchitectureTitle: string;
  javaArchitectureDescription: string;
  javaArchitectureCaption: string;
  javaArchNodes: readonly ArchNode[];
  javaStackHeading: string;
  javaStackItems: readonly StackItem[];
  javaShowsHeading: string;
  javaShowsItems: readonly string[];
  skillGroups: readonly SkillGroupCopy[];
  caseStudies: readonly [CaseStudyCopy, CaseStudyCopy, CaseStudyCopy];
  experienceCards: readonly ExperienceCopy[];
  education: readonly string[];
  languages: readonly { name: string; level: string }[];
  nav: readonly { id: string; hash: string; label: string }[];
  paletteGroups: {
    nav: string;
    work: string;
    links: string;
    actions: string;
  };
};
