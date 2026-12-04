/**
 * i18n: French is the default language (no URL prefix), English lives under /en/.
 * Data files store translatable text as { fr, en } objects (see `L10n`); UI strings live in `ui` below.
 */
export const languages = { fr: 'Français', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';
export const langs = Object.keys(languages) as Lang[];

export type L10n = Record<Lang, string>;

/** Pick the string for `lang` from a { fr, en } object. */
export const t = (value: L10n, lang: Lang): string => value[lang];

/** Route param for [...lang] pages: undefined = default language (no prefix). */
export const langParam = (lang: Lang) => (lang === defaultLang ? undefined : lang);
export const langFromParam = (param: string | undefined): Lang => (param === 'en' ? 'en' : 'fr');

export const ui = {
  fr: {
    'nav.about': 'À propos',
    'nav.experience': 'Expérience',
    'nav.projects': 'Projets',
    'nav.skills': 'Compétences',
    'nav.education': 'Formation',
    'nav.contact': 'Contact',
    'nav.skip': 'Aller au contenu',
    'nav.theme': 'Basculer le thème clair / sombre',
    'nav.lang': 'Read in English',
    'hero.cta.projects': 'Voir mes projets',
    'hero.cta.contact': 'Me contacter',
    'about.eyebrow': 'À propos',
    'about.title': 'De la donnée brute aux systèmes d’IA en production.',
    'pipeline.caption': 'Ce que je construis, de bout en bout',
    'pipeline.data': 'Données',
    'pipeline.data.desc': 'Ingestion, nettoyage, analyse',
    'pipeline.models': 'Modèles',
    'pipeline.models.desc': 'Fine-tuning NLP, Transformers',
    'pipeline.systems': 'Systèmes LLM',
    'pipeline.systems.desc': 'Agents, RAG, orchestration',
    'pipeline.prod': 'Production',
    'pipeline.prod.desc': 'Déploiement, serving, observabilité',
    'experience.eyebrow': 'Expérience',
    'experience.title': 'Parcours professionnel',
    'experience.intro':
      'Du NLP appliqué aux architectures agentiques : conception, entraînement et mise en production de modèles.',
    'experience.internship': 'Stage',
    'experience.present': 'Présent',
    'projects.eyebrow': 'Projets',
    'projects.title': 'Projets sélectionnés',
    'projects.intro':
      'Agents LLM, RAG, extraction d’information et modèles prédictifs, conçus et déployés en contexte réel.',
    'projects.more': 'En savoir plus',
    'projects.all': 'Tous les projets',
    'projects.next': 'Projet suivant',
    'projects.arch': 'Architecture animée',
    'experience.arch': "Voir l'architecture",
    'arch.title': 'Architecture',
    'arch.hint': "De la vue d'ensemble au détail du pipeline, étape par étape.",
    'arch.stack': 'Stack du projet',
    'arch.play': 'Lecture',
    'arch.pause': 'Pause',
    'arch.prev': 'Étape précédente',
    'arch.next': 'Étape suivante',
    'arch.step': 'Étape',
    'skills.eyebrow': 'Compétences',
    'skills.title': 'Stack technique',
    'education.eyebrow': 'Formation',
    'education.title': 'Formation',
    'contact.eyebrow': 'Contact',
    'contact.title.before': 'Discutons de votre prochain',
    'contact.title.accent': 'projet IA',
    'footer.built': 'Construit avec Astro & Tailwind CSS',
  },
  en: {
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.education': 'Education',
    'nav.contact': 'Contact',
    'nav.skip': 'Skip to content',
    'nav.theme': 'Toggle light / dark theme',
    'nav.lang': 'Lire en français',
    'hero.cta.projects': 'See my projects',
    'hero.cta.contact': 'Get in touch',
    'about.eyebrow': 'About',
    'about.title': 'From raw data to AI systems in production.',
    'pipeline.caption': 'What I build, end to end',
    'pipeline.data': 'Data',
    'pipeline.data.desc': 'Ingestion, cleaning, analysis',
    'pipeline.models': 'Models',
    'pipeline.models.desc': 'NLP fine-tuning, Transformers',
    'pipeline.systems': 'LLM systems',
    'pipeline.systems.desc': 'Agents, RAG, orchestration',
    'pipeline.prod': 'Production',
    'pipeline.prod.desc': 'Deployment, serving, observability',
    'experience.eyebrow': 'Experience',
    'experience.title': 'Work experience',
    'experience.intro':
      'From applied NLP to agentic architectures: designing, training and shipping models to production.',
    'experience.internship': 'Internship',
    'experience.present': 'Present',
    'projects.eyebrow': 'Projects',
    'projects.title': 'Selected projects',
    'projects.intro':
      'LLM agents, RAG, information extraction and predictive models, designed and deployed in real-world settings.',
    'projects.more': 'Read more',
    'projects.all': 'All projects',
    'projects.next': 'Next project',
    'projects.arch': 'Animated architecture',
    'experience.arch': 'See the architecture',
    'arch.title': 'Architecture',
    'arch.hint': 'From the big picture down to the pipeline, step by step.',
    'arch.stack': 'Project stack',
    'arch.play': 'Play',
    'arch.pause': 'Pause',
    'arch.prev': 'Previous step',
    'arch.next': 'Next step',
    'arch.step': 'Step',
    'skills.eyebrow': 'Skills',
    'skills.title': 'Tech stack',
    'education.eyebrow': 'Education',
    'education.title': 'Education',
    'contact.eyebrow': 'Contact',
    'contact.title.before': 'Let’s talk about your next',
    'contact.title.accent': 'AI project',
    'footer.built': 'Built with Astro & Tailwind CSS',
  },
} as const;

export type UiKey = keyof (typeof ui)['fr'];
export const useTranslations = (lang: Lang) => (key: UiKey) => ui[lang][key];
