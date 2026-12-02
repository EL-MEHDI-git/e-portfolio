/**
 * Single-record profile data (name, contact, intro). Everything here is public on the site.
 * The phone number from the CV is deliberately NOT published.
 */
export const profile = {
  name: 'El Mehdi HILMI',
  firstName: 'El Mehdi',
  title: 'Ingénieur en intelligence artificielle – Machine Learning',
  location: 'Rabat, Maroc',
  email: 'hilmi.elmehdi98@gmail.com',
  // TODO: add the LinkedIn profile URL.
  linkedin: undefined as string | undefined,
  github: 'https://github.com/EL-MEHDI-git',
  // DRAFT, summarised from the CV; to be validated / rewritten by El Mehdi.
  tagline:
    'Je conçois et déploie des systèmes d’IA : agents LLM, RAG et NLP, du fine-tuning des modèles jusqu’à la production.',
  // DRAFT, summarised from the CV; to be validated / rewritten by El Mehdi.
  about: [
    'Ingénieur IA et Machine Learning, diplômé de l’École des Sciences de l’Information (Rabat) et d’un Master 2 en Machine Learning à l’Université Paris Cité.',
    'Aujourd’hui à la Caisse de Dépôt et de Gestion, je conçois des architectures multi-agents avec LangGraph, des chatbots RAG et des chaînes de traitement documentaire, et je les mets en production avec FastAPI, vLLM, Langfuse et Docker.',
  ],
} as const;
