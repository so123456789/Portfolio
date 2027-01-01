import type { PortfolioCopy } from './types';

export const fr: PortfolioCopy = {
  locale: 'fr',
  htmlLang: 'fr',
  meta: {
    title: 'Souhayl Hersi — Étudiant en génie logiciel et stagiaire développeur',
    description:
      'Portfolio bilingue (FR/EN) de Souhayl Hersi, étudiant en génie logiciel à l’Université d’Ottawa et stagiaire en développement logiciel à Transports Canada.',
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
    statusShort: 'Stagiaire développeur · Transports Canada',
    summary:
      'Étudiant bilingue en génie logiciel concevant des systèmes .NET et Web full-stack fiables, axés sur l’intégrité des données, les tests automatisés et la modernisation.',
    availability: 'Actuellement à Transports Canada · Ouvert aux prochains stages coop',
    primaryCta: 'Consulter le CV',
    downloadCta: 'Télécharger le PDF',
    secondaryCta: 'Me contacter',
    resumeShortCta: 'CV',
    photoAlt: 'Portrait de Souhayl Hersi',
    socialsLabel: 'Liens sociaux et coordonnées',
  },
  about: {
    index: '01',
    heading: 'À propos',
    lead: 'Concevoir des logiciels pragmatiques et faciles à maintenir, de la modernisation dans le secteur public au développement Web full-stack.',
    paragraphs: [
      'J’étudie le génie logiciel à l’Université d’Ottawa (B.Sc.A., diplôme prévu à l’hiver 2029) tout en travaillant comme stagiaire en développement logiciel à Transports Canada, gouvernement du Canada. Au quotidien, je livre des fonctionnalités et des correctifs sur une plateforme .NET 8 d’immatriculation des bâtiments (navires) bâtie avec C#, ASP.NET Core, Blazor et PostgreSQL.',
      'Mon travail met l’accent sur le débogage à la source, la migration soignée des données, la validation automatisée avec xUnit/bUnit et les tests de bout en bout, ainsi que la livraison Agile dans Azure DevOps. Auparavant, j’ai validé des données fédérales de recensement à haut niveau d’exigence à Statistique Canada et animé des ateliers jeunesse de robotique et de programmation dans un camp STIAM bilingue.',
      'Parfaitement bilingue en français et en anglais (et parlant aussi somali), je conçois ce portfolio comme un point d’entrée clair et rapide qui reliera des dépôts full-stack indépendants au fur et à mesure de leur mise en ligne.',
    ],
    highlights: [
      { label: 'Transports Canada', value: 'Stagiaire en développement logiciel' },
      { label: 'Université d’Ottawa', value: 'B.Sc.A. en génie logiciel ’29' },
      { label: 'Bilingue', value: 'Français et anglais (courant)' },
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
      'Cet espace est volontairement réservé à des projets full-stack indépendants et complets plutôt qu’à de petites démos. Chaque réalisation sera publiée dans son propre dépôt avec une URL dédiée et une documentation d’architecture.',
    statusLabels: {
      live: 'En ligne',
      'in-development': 'En développement',
    },
    viewRepoLabel: 'Dépôt source',
    viewLiveLabel: 'Site en ligne',
    architectureLabel: 'Axe d’architecture',
    stackLabel: 'Technologies',
    stackPendingLabel: 'Pile technique · Réservée',
    livePendingLabel: 'URL en ligne : à venir',
    repoPendingLabel: 'Dépôt GitHub : à venir',
    comingSoonNote: 'Dépôt indépendant lancé séparément avec un déploiement dédié.',
    hubFooterNote:
      'Vous souhaitez parcourir mon code public et mon activité en attendant ?',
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
        role: 'Stagiaire en développement logiciel',
        organization: 'Transports Canada, gouvernement du Canada',
        location: 'Ottawa, ON',
        period: 'Sept. 2026 – Aujourd’hui',
        isCurrent: true,
        summary:
          'Modernisation d’une plateforme fédérale existante d’immatriculation des bâtiments (navires) sur .NET 8 avec C#, ASP.NET Core, Blazor et PostgreSQL.',
        highlights: [
          'Livré des fonctionnalités et des correctifs pour une plateforme .NET 8 d’immatriculation des bâtiments (C#, ASP.NET Core, Blazor), en appui à la modernisation d’un système existant et à la migration des données d’immatriculation et de certificats.',
          'Enquêté sur des anomalies signalées en production et par les usagers en remontant aux causes racines dans l’interface, les services dorsaux et les intégrations grâce aux journaux, points d’arrêt et requêtes PostgreSQL.',
          'Renforcé la validation, la gestion des erreurs et les transitions d’état du flux de travail, puis vérifié les changements par des tests xUnit/bUnit et des tests de bout en bout afin de réduire les régressions avant la mise en production.',
          'Collaboré avec des développeurs, analystes d’affaires et testeurs lors de sprints Agile pour revoir le code existant et préciser les exigences, avec suivi des tâches et revues de demandes de tirage dans Azure DevOps.',
        ],
        tags: ['C#', '.NET 8', 'ASP.NET Core', 'Blazor', 'PostgreSQL', 'xUnit / bUnit', 'Azure DevOps'],
      },
      {
        id: 'statistics-canada',
        role: 'Agent recenseur',
        organization: 'Statistique Canada',
        location: 'Ottawa, ON',
        period: 'Juin 2026 – Juill. 2026',
        summary:
          'Collecte et validation de données du recensement fédéral selon des normes strictes d’exactitude, de confidentialité et de délais.',
        highlights: [
          'Validé des données de recensement fédérales pour plus de 100 dossiers, en respectant des normes strictes d’exactitude et d’intégrité des données.',
          'Géré une charge de travail autonome tout en respectant de manière constante les échéances opérationnelles de Statistique Canada.',
          'Communiqué de façon claire et professionnelle avec le public afin de recueillir, clarifier et confirmer des renseignements sensibles.',
        ],
        tags: ['Intégrité des données', 'Validation', 'Normes fédérales', 'Communication publique'],
      },
      {
        id: 'cstm-camp-assistant',
        role: 'Assistant de camp',
        organization: 'Musée des sciences et de la technologie du Canada',
        location: 'Ottawa, ON',
        period: 'Juin 2023 – Août 2023',
        summary:
          'Animation d’ateliers pratiques de robotique et de programmation pour les jeunes dans un camp STIAM bilingue.',
        highlights: [
          'Animé des ateliers de robotique et de programmation auprès de jeunes dans un camp STIAM bilingue (français et anglais).',
          'Accompagné les participants dans la construction pratique de robots et des défis de programmation par blocs.',
          'Encouragé la créativité, l’esprit d’équipe et la résolution structurée de problèmes par l’apprentissage interactif.',
        ],
        tags: ['Animation bilingue', 'Robotique', 'Ateliers de code', 'STIAM'],
      },
    ],
  },
  education: {
    index: '04',
    heading: 'Formation et boîte à outils technique',
    intro: 'Base universitaire en génie logiciel complétée par le mentorat et l’implication communautaire.',
    items: [
      {
        id: 'uottawa-basc',
        title: 'B.Sc.A., génie logiciel',
        institution: 'Université d’Ottawa',
        period: 'Diplôme prévu : hiver 2029',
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
          'Réussi le programme de la Ville d’Ottawa axé sur la préparation professionnelle et le leadership afin de préparer les jeunes aux études postsecondaires et au marché du travail.',
        tags: ['Leadership', 'Préparation professionnelle', 'Communauté'],
      },
      {
        id: 'coding-club-tutor',
        title: 'Tuteur au club de programmation',
        institution: 'Mentorat parascolaire',
        period: 'Engagement communautaire',
        details:
          'Accompagné les membres dans la création de jeux et d’exercices de programmation en VB.NET et C# avec Visual Studio Enterprise, consolidant les bases hors du cadre des cours.',
        tags: ['VB.NET', 'C#', 'Visual Studio Enterprise', 'Mentorat'],
      },
    ],
  },
  toolkit: {
    heading: 'Boîte à outils technique',
    intro: 'Langages, cadres applicatifs, bases de données et outils de vérification utilisés dans mes cours et mes stages.',
    groups: [
      {
        id: 'languages',
        label: 'Langages',
        items: ['C#', 'JavaScript', 'TypeScript', 'Java', 'C++', 'Python', 'SQL', 'HTML / CSS'],
      },
      {
        id: 'frameworks-data',
        label: 'Cadres et données',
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
        items: ['Français et anglais — Bilingue courant', 'Somali'],
      },
    ],
  },
  contact: {
    index: '05',
    heading: 'CV et contact',
    cardTitle: 'Vous recrutez pour des postes ou stages en génie logiciel ?',
    intro:
      'Consultez mon CV en ligne, téléchargez une copie PDF ou contactez-moi directement par courriel ou LinkedIn. Disponible en français et en anglais.',
    emailLabel: 'Courriel',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    availabilityNote: 'Basé à Ottawa, ON · Disponible en français et en anglais.',
    links: {
      email: 'souhaylhersi@gmail.com',
      mailto: 'mailto:souhaylhersi@gmail.com',
      linkedin: 'https://www.linkedin.com/in/souhaylhersi/',
      github: 'https://github.com/so123456789',
    },
  },
  resumeModal: {
    title: 'Souhayl_Hersi_Resume.pdf',
    subtitle: 'CV en génie logiciel · Bilingue (FR / EN)',
    closeLabel: 'Fermer l’aperçu du CV',
    closeButton: 'Fermer',
    openNewTabLabel: 'Ouvrir dans un nouvel onglet',
    downloadLabel: 'Télécharger le PDF',
    fallbackTitle: 'Aperçu PDF intégré indisponible',
    fallbackMessage:
      'Votre navigateur ne peut pas afficher ce PDF directement ici. Utilisez les boutons Ouvrir dans un nouvel onglet ou Télécharger le PDF ci-dessus.',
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
