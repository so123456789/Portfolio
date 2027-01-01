export type Locale = 'en' | 'fr';

export type LocalizedText = Record<Locale, string>;

export type ProjectStatus = 'live' | 'in-development';

export interface NavItem {
  id: 'about' | 'projects' | 'experience' | 'toolkit' | 'resume';
  index: string;
  label: string;
  href: string;
}

export interface ContactLinks {
  email: string;
  mailto: string;
  linkedin: string;
  github: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  details: string;
  tags: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface FlagshipProject {
  /** Unique, stable identifier used for anchor links and view-transition names. */
  id: string;
  /** Controls badge styling and whether live/repo links are emphasized. */
  status: ProjectStatus;
  /** Short slot/index label (e.g. "01", "02", "03"). */
  slotNumber: string;
  /** Bilingual project title. */
  title: LocalizedText;
  /** Short bilingual one-liner shown beneath the title. */
  tagline: LocalizedText;
  /** Concise bilingual description of the problem, scope, or launch plan. */
  description: LocalizedText;
  /** Core technologies used in the standalone repo (keep empty until published). */
  stack: string[];
  /** Optional public GitHub repository URL for standalone flagship builds. */
  repoUrl?: string;
  /** Optional dedicated live deployment URL. */
  liveUrl?: string;
  /** Bilingual summary of the architectural or engineering focus. */
  architectureFocus: LocalizedText;
}

export interface PortfolioCopy {
  locale: Locale;
  htmlLang: string;
  meta: {
    title: string;
    description: string;
    ogImageAlt: string;
  };
  skipLink: string;
  nav: {
    ariaLabel: string;
    items: NavItem[];
  };
  controls: {
    theme: {
      groupLabel: string;
      switchToDark: string;
      switchToLight: string;
      dark: string;
      light: string;
      system: string;
    };
    language: {
      groupLabel: string;
      en: string;
      fr: string;
      switchLabel: string;
      targetLocale: Locale;
      targetPath: string;
    };
  };
  hero: {
    eyebrow: string;
    name: string;
    role: string;
    location: string;
    statusShort: string;
    summary: string;
    availability: string;
    primaryCta: string;
    downloadCta: string;
    secondaryCta: string;
    resumeShortCta: string;
    photoAlt: string;
    socialsLabel: string;
    profileNavLabel: string;
  };
  about: {
    index: string;
    heading: string;
    lead: string;
    paragraphs: string[];
    highlights: {
      label: string;
      value: string;
    }[];
  };
  projects: {
    index: string;
    heading: string;
    slotsBadge: string;
    slotPrefix: string;
    slotPreviewLabel: string;
    standaloneBadge: string;
    intro: string;
    statusLabels: Record<ProjectStatus, string>;
    viewRepoLabel: string;
    viewLiveLabel: string;
    architectureLabel: string;
    stackLabel: string;
    stackPendingLabel: string;
    manifestItems: [string, string, string];
    comingSoonNote: string;
    hubFooterNote: string;
    visitGithubLabel: string;
  };
  experience: {
    index: string;
    heading: string;
    intro: string;
    presentLabel: string;
    items: ExperienceItem[];
  };
  education: {
    index: string;
    heading: string;
    intro: string;
    items: EducationItem[];
  };
  toolkit: {
    heading: string;
    intro: string;
    groups: SkillGroup[];
  };
  contact: {
    index: string;
    heading: string;
    cardTitle: string;
    intro: string;
    emailLabel: string;
    copyEmailLabel: string;
    emailCopiedToast: string;
    emailCopyFailedToast: string;
    linkedinLabel: string;
    githubLabel: string;
    availabilityNote: string;
    links: ContactLinks;
  };
  resumeModal: {
    title: string;
    subtitle: string;
    closeLabel: string;
    closeButton: string;
    openNewTabLabel: string;
    downloadLabel: string;
    loadingLabel: string;
    footerHint: string;
    fallbackTitle: string;
    fallbackMessage: string;
    mobileCardTitle: string;
    mobileCardDescription: string;
    openNativeLabel: string;
    iframeTitle: string;
    fileName: string;
    pdfFile: string;
  };
  footer: {
    copyright: string;
    builtWith: string;
    backToTop: string;
    locationNote: string;
  };
}
