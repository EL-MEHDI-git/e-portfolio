/**
 * Single-record profile data (name, contact, intro). Everything here is public on the site.
 * Phone numbers are published at El Mehdi's request.
 * Photo: drop the file at src/assets/profile.(jpg|jpeg|png|webp). It is picked up automatically (see Portrait.astro).
 */
export const profile = {
  name: 'El Mehdi HILMI',
  title: {
    fr: 'Ingénieur en intelligence artificielle – Machine Learning',
    en: 'Artificial Intelligence Engineer – Machine Learning',
  },
  location: { fr: 'Rabat, Maroc', en: 'Rabat, Morocco' },
  email: 'hilmi.elmehdi98@gmail.com',
  linkedin: 'https://www.linkedin.com/in/el-mehdi-hilmi-8a86a7190/',
  phones: [
    { country: { fr: 'Maroc', en: 'Morocco' }, display: '+212 6 53 66 90 91', tel: '+212653669091' },
    { country: { fr: 'France', en: 'France' }, display: '+33 6 20 68 89 75', tel: '+33620688975' },
  ],
  github: 'https://github.com/EL-MEHDI-git',
  // Summarised from the CV; kept as-is for now (approved by El Mehdi).
  tagline: {
    fr: 'Je conçois et déploie des systèmes d’IA : agents LLM, RAG et NLP, du fine-tuning des modèles jusqu’à la production.',
    en: 'I design and deploy AI systems: LLM agents, RAG and NLP, from model fine-tuning all the way to production.',
  },
  // Approved by El Mehdi.
  about: {
    fr: [
      'Ingénieur IA et Machine Learning, titulaire d’un diplôme d’ingénieur d’État en ingénierie des données et connaissances et d’un Master 2 en Machine Learning pour la Science des Données à l’Université Paris Cité.',
      'Aujourd’hui à la Caisse de Dépôt et de Gestion, je conçois des architectures multi-agents avec LangGraph, des chatbots RAG et des chaînes de traitement documentaire, et je les mets en production avec FastAPI, vLLM, Langfuse et Docker.',
    ],
    en: [
      'AI and Machine Learning engineer, holding a State Engineering Degree in Data and Knowledge Engineering and a Master’s degree (M2) in Machine Learning for Data Science from Université Paris Cité.',
      'Currently at Caisse de Dépôt et de Gestion, I design multi-agent architectures with LangGraph, RAG chatbots and document-processing pipelines, and take them to production with FastAPI, vLLM, Langfuse and Docker.',
    ],
  },
} as const;
