import fr from './data/profil.json';
import en from './data/profil.en.json';

export type Lang = 'fr' | 'en';
export const profils = { fr, en };

const routes = {
  home: { fr: '/', en: '/en/' },
  projects: { fr: '/projets', en: '/en/projects' },
  skills: { fr: '/competences', en: '/en/skills' },
  experience: { fr: '/parcours', en: '/en/experience' },
  contact: { fr: '/contact', en: '/en/contact' },
};
export type Route = keyof typeof routes;
export const path = (lang: Lang, key: Route, id?: string) => routes[key][lang] + (id ? `/${id}` : '');

export const ui = {
  fr: {
    nav: { projects: 'Projets', skills: 'Compétences', experience: 'Parcours', contact: 'Contact' },
    other: 'EN',
    otherLabel: 'English version',
    theme: 'Changer de thème',
    what: 'Ce que je fais',
    whatTitle: 'Des données <em>utiles</em>, de bout en bout',
    preview: 'Aperçu',
    dashTitle: 'Un tableau de bord <em>interactif</em>',
    ctaTitle: 'Un projet, une <em>question</em> ?',
    ctaText: 'Parlons de vos données.',
    ctaButton: 'Me contacter',
    projectsTitle: 'Études de <em>cas</em>',
    back: '← Projets',
    skillsTitle: 'Outils et <em>technologies</em>',
    experienceTitle: 'Expériences et <em>formation</em>',
    education: 'Formation',
    contactTitle: 'Parlons de vos <em>données</em>',
    contactText: 'Une question, un projet, une opportunité ? Écrivez-moi, je réponds avec plaisir.',
    mail: 'Écrire un e-mail',
    seeProfile: 'Voir mon profil',
    location: 'Localisation',
    dash: {
      months: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'],
      kpi: "Lectures vidéo sur l'année",
      aria: 'Lectures vidéo mensuelles',
      note: 'Données fictives, à titre de démonstration. Cliquez sur les supports pour filtrer.',
      tablet: 'Tablette',
    },
  },
  en: {
    nav: { projects: 'Projects', skills: 'Skills', experience: 'Experience', contact: 'Contact' },
    other: 'FR',
    otherLabel: 'Version française',
    theme: 'Toggle theme',
    what: 'What I do',
    whatTitle: '<em>Useful</em> data, end to end',
    preview: 'Preview',
    dashTitle: 'An <em>interactive</em> dashboard',
    ctaTitle: 'A project, a <em>question</em>?',
    ctaText: "Let's talk about your data.",
    ctaButton: 'Get in touch',
    projectsTitle: 'Case <em>studies</em>',
    back: '← Projects',
    skillsTitle: 'Tools and <em>technologies</em>',
    experienceTitle: 'Experience and <em>education</em>',
    education: 'Education',
    contactTitle: "Let's talk about your <em>data</em>",
    contactText: 'A question, a project, an opportunity? Write to me, I would be happy to answer.',
    mail: 'Send an email',
    seeProfile: 'View my profile',
    location: 'Location',
    dash: {
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      kpi: 'Video plays over the year',
      aria: 'Monthly video plays',
      note: 'Fictional data, for demonstration only. Click on the platforms to filter.',
      tablet: 'Tablet',
    },
  },
};
