import type { FlagshipProject } from './types';

/**
 * Standalone flagship full-stack repository hub.
 *
 * To publish a completed project:
 * 1. Change `status` from `'in-development'` to `'live'`.
 * 2. Fill in its real `title`, `tagline`, `description`, `stack`, and `architectureFocus`.
 * 3. Add its dedicated `repoUrl` and `liveUrl`.
 */
export const flagshipProjects: FlagshipProject[] = [
  {
    id: 'flagship-01',
    status: 'in-development',
    slotNumber: '01',
    title: {
      en: 'Flagship Slot 01 — Launching Soon',
      fr: 'Projet phare 01 — Bientôt disponible',
    },
    tagline: {
      en: 'Standalone full-stack repository',
      fr: 'Dépôt full-stack indépendant',
    },
    description: {
      en: 'Reserved for the first independent full-stack application in this hub, shipped in its own GitHub repository with a dedicated live URL, clear setup instructions, and end-to-end documentation.',
      fr: 'Réservé à la première application full-stack indépendante de ce portfolio, publiée dans son propre dépôt GitHub avec une URL en ligne dédiée, un guide d’installation clair et une documentation complète.',
    },
    stack: [],
    architectureFocus: {
      en: 'End-to-end architecture, persistent relational storage, clean API boundaries, and automated verification.',
      fr: 'Architecture de bout en bout, stockage relationnel persistant, interfaces API claires et vérification automatisée.',
    },
  },
  {
    id: 'flagship-02',
    status: 'in-development',
    slotNumber: '02',
    title: {
      en: 'Flagship Slot 02 — Launching Soon',
      fr: 'Projet phare 02 — Bientôt disponible',
    },
    tagline: {
      en: 'Standalone full-stack repository',
      fr: 'Dépôt full-stack indépendant',
    },
    description: {
      en: 'Planned as a second standalone repo built and deployed independently from this portfolio site, linking directly to live hosting and technical decision records once ready for review.',
      fr: 'Prévu comme deuxième dépôt indépendant conçu et déployé séparément de ce site portfolio, avec des liens directs vers l’hébergement en ligne et les notes techniques une fois prêt.',
    },
    stack: [],
    architectureFocus: {
      en: 'Data modeling, predictable state transitions, error handling, and maintainable test coverage.',
      fr: 'Modélisation des données, transitions d’état prévisibles, gestion des erreurs et couverture de tests maintenable.',
    },
  },
  {
    id: 'flagship-03',
    status: 'in-development',
    slotNumber: '03',
    title: {
      en: 'Flagship Slot 03 — Launching Soon',
      fr: 'Projet phare 03 — Bientôt disponible',
    },
    tagline: {
      en: 'Standalone full-stack repository',
      fr: 'Dépôt full-stack indépendant',
    },
    description: {
      en: 'Reserved for a third independent full-stack release arriving sequentially, ensuring each project stays focused, well-tested, and accessible in its own repository with a dedicated URL.',
      fr: 'Réservé à une troisième réalisation full-stack indépendante publiée progressivement, afin que chaque projet demeure ciblé, testé et accessible dans son propre dépôt avec une URL dédiée.',
    },
    stack: [],
    architectureFocus: {
      en: 'Accessible bilingual UX, automated CI/CD deployment, and observable production behavior.',
      fr: 'Expérience bilingue accessible, déploiement CI/CD automatisé et comportement observable en production.',
    },
  },
];
