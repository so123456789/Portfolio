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
      en: 'Flagship Build 01 — In Development',
      fr: 'Projet phare 01 — En développement',
    },
    tagline: {
      en: 'Backend API & Relational Data Architecture',
      fr: 'API back-end et architecture de données relationnelles',
    },
    description: {
      en: 'Independent full-stack repository launching with a dedicated deployment, relational schema design, clear API contracts, and automated test coverage.',
      fr: 'Application full-stack indépendante livrée avec un déploiement dédié, un schéma relationnel soigné, des contrats d’API clairs et des tests automatisés.',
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
      en: 'Flagship Build 02 — In Development',
      fr: 'Projet phare 02 — En développement',
    },
    tagline: {
      en: 'Full-Stack Web & Predictable State Workflows',
      fr: 'Application web full-stack et gestion d’état',
    },
    description: {
      en: 'Standalone web application emphasizing data modeling, predictable workflow transitions, strong validation and error handling, and maintainable tests.',
      fr: 'Application web autonome axée sur la modélisation des données, des transitions d’état prévisibles, une validation rigoureuse et une couverture de tests maintenable.',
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
      en: 'Flagship Build 03 — In Development',
      fr: 'Projet phare 03 — En développement',
    },
    tagline: {
      en: 'Bilingual UX & Automated Delivery Pipeline',
      fr: 'Expérience bilingue et livraison CI/CD automatisée',
    },
    description: {
      en: 'Dedicated repository pairing accessible English/French UX with automated CI checks, reproducible builds, and clear architecture notes.',
      fr: 'Dépôt dédié alliant interface bilingue accessible, vérifications CI automatisées, déploiement reproductible et notes d’architecture.',
    },
    stack: [],
    architectureFocus: {
      en: 'Accessible bilingual UX, automated CI/CD deployment, and observable production behavior.',
      fr: 'Expérience bilingue accessible, déploiement CI/CD automatisé et observabilité en production.',
    },
  },
];
