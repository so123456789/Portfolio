import type { PortfolioCopy } from './types';

export const fr: PortfolioCopy = {
  locale: 'fr',
  htmlLang: 'fr',
  meta: {
    title: 'Souhayl Hersi — Développeur logiciel coop · Génie logiciel uOttawa',
    description:
      'Portfolio bilingue (FR/EN) de Souhayl Hersi — développeur coop à Transports Canada et étudiant en génie logiciel à uOttawa (.NET 10, C#, PostgreSQL).',
    ogImageAlt:
      'Souhayl Hersi — Développeur logiciel coop à Transports Canada et étudiant en génie logiciel à l’Université d’Ottawa',
  },
  skipLink: 'Aller au contenu principal',
  nav: {
    ariaLabel: 'Navigation principale',
    items: [
      { id: 'about', index: '01', label: 'À propos', href: '#about' },
      { id: 'projects', index: '02', label: 'Projets', href: '#projects' },
      { id: 'experience', index: '03', label: 'Expérience', href: '#experience' },
      { id: 'toolkit', index: '04', label: 'Formation et outils', href: '#toolkit' },
      { id: 'resume', index: '05', label: 'CV et contact', href: '#resume' },
    ],
  },
  controls: {
    theme: {
      groupLabel: 'Thème d’affichage',
      switchToDark: 'Passer au thème sombre',
      switchToLight: 'Passer au thème clair',
      dark: 'Sombre',
      light: 'Clair',
      system: 'Système',
    },
    language: {
      groupLabel: 'Choix de la langue',
      en: 'EN',
      fr: 'FR',
      switchLabel: 'Switch to English',
      targetLocale: 'en',
      targetPath: '',
    },
  },
  hero: {
    eyebrow: 'Ottawa, ON · Bilingue FR/EN',
    name: 'Souhayl Hersi',
    role: 'Étudiant en génie logiciel · Université d’Ottawa',
    location: 'Ottawa, ON',
    statusShort: 'Développeur logiciel coop · Transports Canada',
    summary:
      'Développement de fonctionnalités .NET 10, ASP.NET Core, Blazor et PostgreSQL, axé sur la modernisation, l’intégrité des données et les tests automatisés.',
    availability: 'Actuellement à Transports Canada · Ouvert aux prochains stages coop',
    primaryCta: 'Consulter le CV',
    downloadCta: 'Télécharger le PDF',
    secondaryCta: 'Me contacter',
    resumeShortCta: 'CV',
    photoAlt: 'Portrait de Souhayl Hersi',
    socialsLabel: 'Liens sociaux et coordonnées',
    profileNavLabel: 'Profil et navigation',
  },
  about: {
    index: '01',
    heading: 'À propos',
    lead: 'Concevoir des logiciels fiables et testables, de la modernisation des systèmes fédéraux au développement web full-stack.',
    paragraphs: [
      'J’étudie le génie logiciel à l’Université d’Ottawa (B.Sc.A., diplôme prévu à l’hiver 2029) et je travaille comme stagiaire en développement logiciel (coop) à Transports Canada, gouvernement du Canada. Au quotidien, je livre des fonctionnalités et des correctifs sur une plateforme .NET 10 d’immatriculation des bâtiments bâtie avec C#, ASP.NET Core, Blazor et PostgreSQL.',
      'Mon approche privilégie le diagnostic à la source entre l’interface et la base de données, la migration soignée des données, la validation automatisée avec xUnit/bUnit et les tests de bout en bout, ainsi que la livraison Agile dans Azure DevOps. Auparavant, j’ai recueilli et validé plus de 100 dossiers du recensement fédéral à Statistique Canada et animé des activités de robotique et de programmation au Musée des sciences et de la technologie du Canada.',
      'Trilingue — maîtrise du français et de l’anglais, et locuteur du somali —, je collabore aisément au sein d’équipes d’ingénierie bilingues au Canada. Voici mon parcours, mes outils techniques et les emplacements dédiés à mes prochains projets full-stack indépendants.',
    ],
    highlights: [
      { label: 'Transports Canada', value: 'Stagiaire en développement logiciel (coop)' },
      { label: 'Université d’Ottawa', value: 'B.Sc.A., génie logiciel (2029)' },
      { label: 'Langues', value: 'Français et anglais · Somali' },
    ],
  },
  projects: {
    index: '02',
    heading: 'Projets phares',
    slotsBadge: '3 dépôts indépendants',
    slotPrefix: 'Emplacement',
    slotPreviewLabel: 'Aperçu d’architecture',
    standaloneBadge: 'Dépôt dédié',
    intro:
      'Vitrine dédiée à des applications full-stack indépendantes, publiées chacune dans son propre dépôt GitHub avec déploiement dédié, tests et notes d’architecture.',
    statusLabels: {
      live: 'En ligne',
      'in-development': 'En développement',
    },
    viewRepoLabel: 'Dépôt source',
    viewLiveLabel: 'Site en ligne',
    architectureLabel: 'Axe d’architecture',
    stackLabel: 'Technologies',
    stackPendingLabel: 'Technologies · À venir',
    manifestItems: ['Dépôt dédié', 'Déploiement', 'Notes d’architecture'],
    comingSoonNote: 'Dépôt indépendant lancé séparément avec un déploiement dédié.',
    hubFooterNote:
      'Vous souhaitez parcourir mon code public et mon activité en attendant\u00A0?',
    visitGithubLabel: 'Voir GitHub',
  },
  experience: {
    index: '03',
    heading: 'Expérience',
    intro: 'Ingénierie logicielle fédérale, validation de données publiques et animation STIAM bilingue.',
    presentLabel: 'Aujourd’hui',
    items: [
      {
        id: 'transport-canada',
        role: 'Stagiaire en développement logiciel (coop)',
        organization: 'Transports Canada, gouvernement du Canada',
        location: 'Ottawa, ON',
        period: 'Sept. 2026 – aujourd’hui',
        isCurrent: true,
        summary:
          'Modernisation d’une plateforme fédérale existante d’immatriculation des bâtiments sur .NET 10 avec C#, ASP.NET Core, Blazor et PostgreSQL.',
        highlights: [
          'Livraison de fonctionnalités et de correctifs sur une plateforme .NET 10 d’immatriculation des bâtiments (C#, ASP.NET Core, Blazor), en appui à la modernisation d’un système fédéral existant et à la migration des données d’immatriculation et de certificats.',
          'Diagnostic d’anomalies signalées en production et par les usagers dans l’interface, les services back-end et les intégrations (journaux, points d’arrêt et requêtes PostgreSQL) afin de valider les données et l’état des flux de travail.',
          'Renforcement de la validation, de la gestion des erreurs et des transitions d’état des flux de travail, validé par des tests xUnit/bUnit et des tests de bout en bout afin de réduire les risques de régression.',
          'Collaboration avec des développeurs, analystes d’affaires et testeurs en sprints Agile pour revoir le code existant et préciser les exigences, avec suivi des tâches et revues de demandes de fusion (pull requests) dans Azure DevOps.',
        ],
        tags: ['C#', '.NET 10', 'ASP.NET Core', 'Blazor', 'PostgreSQL', 'xUnit / bUnit', 'Azure DevOps'],
      },
      {
        id: 'statistics-canada',
        role: 'Agent recenseur',
        organization: 'Statistique Canada',
        location: 'Ottawa, ON',
        period: 'Juin 2026 – juill. 2026',
        summary:
          'Collecte et validation de données du recensement fédéral selon des normes strictes d’exactitude, de confidentialité et de délais.',
        highlights: [
          'Collecte et validation des données du recensement fédéral sur plus de 100 dossiers, dans le respect strict des normes d’exactitude et d’intégrité.',
          'Gestion autonome de la charge de travail et respect constant des échéances opérationnelles de Statistique Canada.',
          'Communication claire et professionnelle avec le public pour recueillir, clarifier et confirmer des renseignements confidentiels.',
        ],
        tags: ['Intégrité des données', 'Validation', 'Normes fédérales', 'Communication publique'],
      },
      {
        id: 'cstm-camp-assistant',
        role: 'Assistant de camp',
        organization: 'Musée des sciences et de la technologie du Canada',
        location: 'Ottawa, ON',
        period: 'Juin 2023 – août 2023',
        summary:
          'Animation d’activités de robotique et de programmation auprès de jeunes dans un camp STIAM bilingue.',
        highlights: [
          'Animation d’activités de robotique et de programmation auprès de jeunes dans un camp STIAM bilingue.',
          'Accompagnement des participants dans la construction pratique de robots et les défis de programmation par blocs.',
          'Stimulation de la créativité et de la résolution de problèmes par l’apprentissage interactif.',
        ],
        tags: ['Animation bilingue', 'Robotique', 'Ateliers de code', 'STIAM'],
      },
    ],
  },
  education: {
    index: '04',
    heading: 'Formation et outils techniques',
    intro: 'Base universitaire en génie logiciel complétée par le mentorat et l’implication communautaire.',
    items: [
      {
        id: 'uottawa-basc',
        title: 'B.Sc.A., génie logiciel',
        institution: 'Université d’Ottawa',
        period: 'Diplôme prévu\u00A0: hiver 2029',
        details:
          'Programme de premier cycle couvrant l’architecture logicielle, la conception orientée objet, les structures de données, les algorithmes, les bases de données relationnelles et le travail d’équipe.',
        tags: ['Génie logiciel', 'Algorithmes', 'Bases de données', 'Campus bilingue'],
      },
      {
        id: 'youth-futures',
        title: 'Diplômé, Youth Futures (Avenir jeunesse)',
        institution: 'Ville d’Ottawa',
        period: '2023',
        details:
          'Programme de la Ville d’Ottawa axé sur la préparation professionnelle et le leadership pour accompagner les jeunes vers les études postsecondaires et le marché du travail.',
        tags: ['Leadership', 'Préparation professionnelle', 'Communauté'],
      },
      {
        id: 'coding-club-tutor',
        title: 'Tuteur au club de programmation',
        institution: 'Mentorat parascolaire',
        period: 'Engagement communautaire',
        details:
          'Accompagnement des membres dans la création de jeux et d’exercices de programmation en VB.NET et C# avec Visual Studio Enterprise, hors du cadre des cours.',
        tags: ['VB.NET', 'C#', 'Visual Studio Enterprise', 'Mentorat'],
      },
    ],
  },
  toolkit: {
    heading: 'Outils techniques',
    intro: 'Langages, frameworks, bases de données et outils de vérification utilisés dans mes cours et mes stages.',
    groups: [
      {
        id: 'languages',
        label: 'Langages',
        items: ['C#', 'JavaScript', 'TypeScript', 'Java', 'C++', 'Python', 'SQL', 'HTML / CSS'],
      },
      {
        id: 'frameworks-data',
        label: 'Frameworks et données',
        items: [
          '.NET 10',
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
        label: 'Tests et DevOps',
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
        label: 'Langues parlées',
        items: ['Français et anglais — Maîtrise bilingue', 'Somali'],
      },
    ],
  },
  contact: {
    index: '05',
    heading: 'CV et contact',
    cardTitle: 'Vous recrutez pour un stage coop ou un poste en génie logiciel\u00A0?',
    intro:
      'Consultez mon CV en ligne, téléchargez une copie PDF ou contactez-moi directement par courriel ou LinkedIn. Disponible en français et en anglais.',
    emailLabel: 'Courriel',
    copyEmailLabel: 'Copier le courriel',
    emailCopiedToast: 'Courriel copié',
    emailCopyFailedToast: 'Impossible de copier le courriel',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    availabilityNote: 'Établi à Ottawa, ON · Disponible en français et en anglais.',
    links: {
      email: 'souhaylhersi@gmail.com',
      mailto: 'mailto:souhaylhersi@gmail.com',
      linkedin: 'https://www.linkedin.com/in/souhaylhersi/',
      github: 'https://github.com/so123456789',
    },
  },
  resumeModal: {
    title: 'Souhayl_Hersi_Resume.pdf',
    subtitle: 'CV en génie logiciel · PDF (en anglais)',
    closeLabel: 'Fermer l’aperçu du CV',
    closeButton: 'Fermer',
    openNewTabLabel: 'Ouvrir dans un nouvel onglet',
    downloadLabel: 'Télécharger le PDF',
    loadingLabel: 'Chargement du CV PDF…',
    footerHint: 'Échap pour fermer · Ouvrir ou télécharger ci-dessus',
    fallbackTitle: 'Aperçu PDF intégré indisponible',
    fallbackMessage:
      'Votre navigateur ne peut pas afficher ce PDF directement ici. Utilisez les boutons «\u00A0Ouvrir dans un nouvel onglet\u00A0» ou «\u00A0Télécharger le PDF\u00A0» ci-dessus.',
    mobileCardTitle: 'Consulter le CV complet sur mobile',
    mobileCardDescription:
      'Safari sur iOS et Chrome sur Android affichent les PDF multipages de façon optimale dans leur lecteur natif (zoom et défilement fluides).',
    openNativeLabel: 'Ouvrir le PDF dans le lecteur natif',
    iframeTitle: 'Visionneuse PDF du CV de Souhayl Hersi',
    fileName: 'Souhayl_Hersi_Resume.pdf',
    pdfFile: 'Souhayl_Hersi_Resume.pdf',
  },
  footer: {
    copyright: '© 2026 Souhayl Hersi',
    builtWith: 'Conçu avec Astro · Statique, rapide et bilingue.',
    backToTop: 'Haut de page',
    locationNote: 'Ottawa, ON',
  },
};
