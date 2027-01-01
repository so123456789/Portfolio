import type { PortfolioCopy } from './types';

export const en: PortfolioCopy = {
  locale: 'en',
  htmlLang: 'en',
  meta: {
    title: 'Souhayl Hersi — Software Engineering Student & Developer Co-op',
    description:
      'Bilingual (EN/FR) portfolio of Souhayl Hersi, a Software Engineering student at the University of Ottawa and Software Developer Co-op at Transport Canada building reliable full-stack systems.',
    ogImageAlt:
      'Souhayl Hersi — Software Developer Co-op at Transport Canada and Software Engineering student at the University of Ottawa',
  },
  skipLink: 'Skip to main content',
  nav: {
    ariaLabel: 'Primary navigation',
    items: [
      { id: 'about', index: '01', label: 'About', href: '#about' },
      { id: 'projects', index: '02', label: 'Projects', href: '#projects' },
      { id: 'experience', index: '03', label: 'Experience', href: '#experience' },
      { id: 'toolkit', index: '04', label: 'Education & Toolkit', href: '#toolkit' },
      { id: 'resume', index: '05', label: 'Resume & Contact', href: '#resume' },
    ],
  },
  controls: {
    theme: {
      groupLabel: 'Color theme',
      switchToDark: 'Switch to dark theme',
      switchToLight: 'Switch to light theme',
      dark: 'Dark',
      light: 'Light',
      system: 'System',
    },
    language: {
      groupLabel: 'Language selection',
      en: 'EN',
      fr: 'FR',
      switchLabel: 'Passer en français',
      targetLocale: 'fr',
      targetPath: 'fr/',
    },
  },
  hero: {
    eyebrow: 'Ottawa, ON · Bilingual EN/FR',
    name: 'Souhayl Hersi',
    role: 'Software Engineering Student · University of Ottawa',
    location: 'Ottawa, ON',
    statusShort: 'Software Developer Co-op · Transport Canada',
    summary:
      'Bilingual Software Engineering student building dependable .NET and full-stack web systems, focused on data integrity, automated testing, and clean modernization.',
    availability: 'Currently at Transport Canada · Open to future co-op opportunities',
    primaryCta: 'View Resume',
    downloadCta: 'Download PDF',
    secondaryCta: 'Get in Touch',
    resumeShortCta: 'Resume',
    photoAlt: 'Portrait of Souhayl Hersi',
    socialsLabel: 'Social and contact links',
  },
  about: {
    index: '01',
    heading: 'About',
    lead: 'Engineering pragmatic, maintainable software across public-sector modernization and full-stack web development.',
    paragraphs: [
      'I study Software Engineering at the University of Ottawa (BASc, Expected Winter 2029) while working as a Software Developer Co-op at Transport Canada, Government of Canada. Day to day, I ship features and fixes on a .NET 8 vessel registration platform built with C#, ASP.NET Core, Blazor, and PostgreSQL.',
      'My work emphasizes root-cause debugging, careful data migration, automated verification with xUnit/bUnit and end-to-end testing, and collaborative Agile delivery in Azure DevOps. Previously, I validated high-accuracy federal census data at Statistics Canada and led youth robotics and coding workshops in a bilingual STEAM camp.',
      'Fluent in both English and French (and conversant in Somali), I design this portfolio as a calm, fast index that will link out to standalone full-stack repositories as each one launches.',
    ],
    highlights: [
      { label: 'Transport Canada', value: 'Software Developer Co-op' },
      { label: 'University of Ottawa', value: 'BASc Software Engineering ’29' },
      { label: 'Bilingual', value: 'English & French (Fluent)' },
    ],
  },
  projects: {
    index: '02',
    heading: 'Flagship Projects',
    slotsBadge: '3 Standalone Slots',
    slotPrefix: 'Slot',
    slotPreviewLabel: 'Architecture Preview',
    standaloneBadge: 'Standalone Repo',
    intro:
      'This hub intentionally showcases independent, production-grade full-stack repositories rather than small demos. Each build below will launch in its own repository with a dedicated live URL and architecture notes.',
    statusLabels: {
      live: 'Live',
      'in-development': 'In Development',
    },
    viewRepoLabel: 'Source Repo',
    viewLiveLabel: 'Live Site',
    architectureLabel: 'Architecture Focus',
    stackLabel: 'Stack',
    stackPendingLabel: 'Stack · Reserved',
    livePendingLabel: 'Live URL: Pending',
    repoPendingLabel: 'GitHub Repo: Pending',
    comingSoonNote: 'Standalone repository launching separately with dedicated deployment.',
    hubFooterNote:
      'Want to browse current public code and activity in the meantime?',
    visitGithubLabel: 'Visit GitHub',
  },
  experience: {
    index: '03',
    heading: 'Experience',
    intro: 'Federal software engineering, high-integrity public data work, and bilingual STEAM education.',
    presentLabel: 'Present',
    items: [
      {
        id: 'transport-canada',
        role: 'Software Developer Co-op',
        organization: 'Transport Canada, Government of Canada',
        location: 'Ottawa, ON',
        period: 'Sept 2026 – Present',
        isCurrent: true,
        summary:
          'Modernizing a legacy Government of Canada vessel registration platform on .NET 8 with C#, ASP.NET Core, Blazor, and PostgreSQL.',
        highlights: [
          'Delivered features and bug fixes for a .NET 8 vessel registration platform (C#, ASP.NET Core, Blazor), supporting legacy modernization and registration/certificate data migration.',
          'Investigated production and customer-reported issues by tracing root causes across UI components, backend services, and integrations using logs, breakpoints, and PostgreSQL queries.',
          'Strengthened validation, error handling, and workflow state transitions, verifying changes with xUnit/bUnit unit tests and end-to-end testing to reduce regression risk before release.',
          'Collaborated with developers, business analysts, and testers in Agile sprints to review legacy code and refine requirements, tracking work items and pull requests in Azure DevOps.',
        ],
        tags: ['C#', '.NET 8', 'ASP.NET Core', 'Blazor', 'PostgreSQL', 'xUnit / bUnit', 'Azure DevOps'],
      },
      {
        id: 'statistics-canada',
        role: 'Census Enumerator',
        organization: 'Statistics Canada',
        location: 'Ottawa, ON',
        period: 'June 2026 – July 2026',
        summary:
          'Collected and validated federal census records with strict accuracy, confidentiality, and deadline accountability.',
        highlights: [
          'Validated federal census data across 100+ assignments, maintaining strict accuracy and data-integrity standards for federal reporting.',
          'Managed an independent caseload while consistently meeting Statistics Canada operational deadlines.',
          'Communicated clearly and professionally with the public to gather, clarify, and confirm sensitive information.',
        ],
        tags: ['Data Integrity', 'Validation', 'Federal Compliance', 'Public Communication'],
      },
      {
        id: 'cstm-camp-assistant',
        role: 'Camp Assistant',
        organization: 'Canada Science and Technology Museum',
        location: 'Ottawa, ON',
        period: 'June 2023 – Aug 2023',
        summary:
          'Facilitated hands-on robotics and coding workshops for youth in a bilingual STEAM environment.',
        highlights: [
          'Led robotics and coding workshops for youth in a bilingual English/French STEAM camp.',
          'Guided participants through hands-on robot building and block-coding challenges.',
          'Fostered creativity, teamwork, and structured problem-solving through interactive learning.',
        ],
        tags: ['Bilingual Facilitation', 'Robotics', 'Coding Workshops', 'STEAM'],
      },
    ],
  },
  education: {
    index: '04',
    heading: 'Education & Technical Toolkit',
    intro: 'Academic foundation in software engineering alongside community mentorship and leadership.',
    items: [
      {
        id: 'uottawa-basc',
        title: 'BASc, Software Engineering',
        institution: 'University of Ottawa',
        period: 'Expected Winter 2029',
        details:
          'Undergraduate engineering program covering software architecture, object-oriented design, data structures, algorithms, relational databases, and team-based delivery.',
        tags: ['Software Engineering', 'Algorithms', 'Databases', 'Bilingual Campus'],
      },
      {
        id: 'youth-futures',
        title: 'Youth Futures Graduate',
        institution: 'City of Ottawa',
        period: '2023',
        details:
          'Completed the City of Ottawa career-readiness and leadership program preparing youth for post-secondary and workplace success.',
        tags: ['Leadership', 'Career Readiness', 'Community'],
      },
      {
        id: 'coding-club-tutor',
        title: 'Coding Club Tutor',
        institution: 'Extracurricular Mentorship',
        period: 'Community Involvement',
        details:
          'Supported club members in building games and programming exercises in VB.NET and C# using Visual Studio Enterprise, reinforcing core programming fundamentals outside coursework.',
        tags: ['VB.NET', 'C#', 'Visual Studio Enterprise', 'Mentorship'],
      },
    ],
  },
  toolkit: {
    heading: 'Technical Toolkit',
    intro: 'Core languages, frameworks, data stores, and verification tools I reach for across coursework and co-op engineering.',
    groups: [
      {
        id: 'languages',
        label: 'Languages',
        items: ['C#', 'JavaScript', 'TypeScript', 'Java', 'C++', 'Python', 'SQL', 'HTML / CSS'],
      },
      {
        id: 'frameworks-data',
        label: 'Frameworks & Data',
        items: [
          '.NET 8',
          'ASP.NET Core',
          'Blazor',
          'React',
          'Next.js',
          'Astro',
          'PostgreSQL',
          'Supabase',
          'SQLite',
          'MySQL',
        ],
      },
      {
        id: 'testing-devops',
        label: 'Testing & DevOps',
        items: [
          'xUnit / bUnit',
          'Git / GitHub',
          'Azure DevOps',
          'Docker',
          'Visual Studio',
          'Android Studio',
        ],
      },
      {
        id: 'spoken-languages',
        label: 'Spoken Languages',
        items: ['English & French — Fluent Bilingual', 'Somali'],
      },
    ],
  },
  contact: {
    index: '05',
    heading: 'Resume & Contact',
    cardTitle: 'Evaluating for Software Engineering roles or co-op internships?',
    intro:
      'Inspect my resume inline, download a PDF copy, or reach out directly via email or LinkedIn. Available in both English and French.',
    emailLabel: 'Email',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    availabilityNote: 'Based in Ottawa, ON · Available in English and French.',
    links: {
      email: 'souhaylhersi@gmail.com',
      mailto: 'mailto:souhaylhersi@gmail.com',
      linkedin: 'https://www.linkedin.com/in/souhaylhersi/',
      github: 'https://github.com/so123456789',
    },
  },
  resumeModal: {
    title: 'Souhayl_Hersi_Resume.pdf',
    subtitle: 'Software Engineering Resume · Bilingual (EN / FR)',
    closeLabel: 'Close resume preview',
    closeButton: 'Close',
    openNewTabLabel: 'Open in new tab',
    downloadLabel: 'Download PDF',
    fallbackTitle: 'Inline PDF preview unavailable',
    fallbackMessage:
      'Your browser cannot display an embedded PDF here. Use the Open in new tab or Download PDF buttons above to view the resume.',
    mobileCardTitle: 'View full resume on mobile',
    mobileCardDescription:
      'iOS Safari and Android Chrome render multi-page PDFs best in their native viewer with smooth pinch-to-zoom and scrolling.',
    openNativeLabel: 'Open PDF in Native Viewer',
    iframeTitle: 'Souhayl Hersi resume PDF viewer',
    fileName: 'Souhayl_Hersi_Resume.pdf',
    pdfFile: 'Souhayl_Hersi_Resume.pdf',
  },
  footer: {
    copyright: '© 2026 Souhayl Hersi',
    builtWith: 'Built with Astro · Static, fast & bilingual.',
    backToTop: 'Back to top',
    locationNote: 'Ottawa, ON',
  },
};
