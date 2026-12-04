// Animated architecture diagrams for project detail pages, keyed by project slug.
// Rendered by src/components/ArchitectureFlow.astro. Every node/step must come from material El Mehdi provided.
//
// An architecture has one or more VIEWS (tabs), e.g. a global/deployment view and a zoom on one part.
// Each view positions its nodes on a grid, twice: `h` = wide layout (desktop), `v` = narrow layout
// (phones/tablets), as [column, row]. Columns may be fractional (0.5 = between two columns); rows index
// into the view's `rows` (pixel y of each row). Containers (e.g. Docker around the app) are drawn
// around their member nodes, `level` = how many containers deep (1 = innermost).

import type { L10n } from '../i18n';

export type ArchIcon = 'doc' | 'docs' | 'user' | 'layers' | 'search' | 'chat' | 'zoom';
export type Route = 'hvh' | 'vhv';

export interface ArchNode {
  id: string;
  /** Lane (phase) the node belongs to, index into the view's `lanes` (for the lane label). */
  lane?: number;
  title: L10n;
  subtitle: L10n;
  /** Tech logo key (file name in src/assets/tech/), or a generic icon. */
  logo?: string;
  icon?: ArchIcon;
  /** Clicking the node opens this view (id). */
  zoom?: string;
  h: [number, number];
  v: [number, number];
}

export interface ArchEdge {
  from: string;
  to: string;
  /** Short label drawn on the edge (wide layout only). */
  label?: L10n;
  /** Parallel offset in px, per layout (to separate edges between the same two nodes). */
  off?: { h?: number; v?: number };
  /** Elbow routing per layout: horizontal-vertical-horizontal or vertical-horizontal-vertical. */
  route?: { h?: Route; v?: Route };
  /** Detour around everything: a y (wide layout) or x (narrow layout) the edge runs along. */
  via?: { h?: number; v?: number };
}

export interface ArchContainer {
  id: string;
  title: L10n;
  logo?: string;
  members: string[];
  level: number;
}

export interface ArchStep {
  nodes: string[];
  /** Edge ids: "from>to" (a string edge) or the `id` given in `edges` below. */
  edges: string[];
  containers?: string[];
  caption: L10n;
}

export interface LayoutSpec {
  rows: number[];
  /** viewBox height. */
  vh: number;
  /** viewBox width (default 1000 wide / 360 narrow): smaller = everything drawn bigger. */
  vw?: number;
}

export interface ArchView {
  id: string;
  label: L10n;
  layout: { h: LayoutSpec; v: LayoutSpec };
  /** Phases; `from` = index of the phase's first step. */
  lanes?: { title: L10n; short: L10n; from: number }[];
  containers?: ArchContainer[];
  nodes: ArchNode[];
  edges: (string | (ArchEdge & { id: string }))[];
  steps: ArchStep[];
}

export interface Architecture {
  views: ArchView[];
}

export const architectures: Record<string, Architecture> = {
  // Sources: the global architecture and RAG architecture diagrams provided by El Mehdi (Talend chatbot).
  'talend-llm-chatbot': {
    views: [
      {
        id: 'global',
        label: { fr: "Vue d'ensemble", en: 'Overview' },
        layout: {
          h: { rows: [56, 118, 180], vh: 256, vw: 904 },
          v: { rows: [34, 110, 186, 262, 338, 430], vh: 498 },
        },
        containers: [
          { id: 'lightsail', title: { fr: 'Amazon Lightsail', en: 'Amazon Lightsail' }, logo: 'aws', members: ['rag'], level: 3 },
          { id: 'docker', title: { fr: 'Docker', en: 'Docker' }, logo: 'docker', members: ['rag'], level: 2 },
          { id: 'streamlit', title: { fr: 'Streamlit', en: 'Streamlit' }, logo: 'streamlit', members: ['rag'], level: 1 },
        ],
        nodes: [
          { id: 'user', icon: 'user', title: { fr: 'Utilisateur', en: 'User' }, subtitle: { fr: 'Interface de chat', en: 'Chat interface' }, h: [0, 1], v: [0.5, 0] },
          { id: 'rag', icon: 'zoom', zoom: 'rag', title: { fr: 'Pipeline RAG', en: 'RAG pipeline' }, subtitle: { fr: 'Voir le détail →', en: 'See the details →' }, h: [1.8, 1], v: [0.5, 3] },
          { id: 'pg', logo: 'postgresql', title: { fr: 'PostgreSQL', en: 'PostgreSQL' }, subtitle: { fr: 'Questions, réponses', en: 'Queries, answers' }, h: [3.5, 0], v: [0, 5] },
          { id: 'slack', logo: 'slack', title: { fr: 'Slack', en: 'Slack' }, subtitle: { fr: 'Feedbacks', en: 'Feedback' }, h: [3.5, 2], v: [1, 5] },
        ],
        edges: [
          { id: 'query', from: 'user', to: 'rag', label: { fr: 'Question', en: 'Query' }, off: { h: -10, v: 26 } },
          { id: 'answer', from: 'rag', to: 'user', label: { fr: 'Réponse', en: 'Answer' }, off: { h: 10, v: 52 } },
          { id: 'feedback', from: 'user', to: 'pg', label: { fr: 'Feedback', en: 'Feedback' }, via: { h: 18, v: 28 } },
          { id: 'store', from: 'rag', to: 'pg', route: { h: 'hvh', v: 'vhv' } },
          { id: 'notify', from: 'rag', to: 'slack', route: { h: 'hvh', v: 'vhv' } },
        ],
        steps: [
          {
            nodes: [],
            edges: [],
            containers: ['lightsail', 'docker', 'streamlit'],
            caption: {
              fr: "L'application Streamlit est conteneurisée avec Docker et hébergée sur Amazon Lightsail, déployée via CI/CD.",
              en: 'The Streamlit app is containerised with Docker and hosted on Amazon Lightsail, deployed through CI/CD.',
            },
          },
          {
            nodes: ['user'],
            edges: ['query'],
            caption: {
              fr: "Un utilisateur pose sa question dans l'interface de chat.",
              en: 'A user asks a question in the chat interface.',
            },
          },
          {
            nodes: ['rag'],
            edges: [],
            caption: {
              fr: "Le pipeline RAG retrouve les passages utiles de la documentation Talend et génère la réponse. Cliquez dessus pour le voir en détail.",
              en: 'The RAG pipeline retrieves the useful passages of the Talend documentation and generates the answer. Click it to see it in detail.',
            },
          },
          {
            nodes: ['user'],
            edges: ['answer'],
            caption: {
              fr: "La réponse est renvoyée à l'utilisateur.",
              en: 'The answer is sent back to the user.',
            },
          },
          {
            nodes: ['user'],
            edges: ['feedback'],
            caption: {
              fr: "L'utilisateur peut donner un feedback sur la réponse.",
              en: 'The user can give feedback on the answer.',
            },
          },
          {
            nodes: ['pg', 'slack'],
            edges: ['store', 'notify', 'feedback'],
            caption: {
              fr: 'Questions, réponses et feedbacks sont enregistrés dans PostgreSQL, et une notification arrive sur Slack.',
              en: 'Queries, answers and feedback are stored in PostgreSQL, and a notification is sent to Slack.',
            },
          },
        ],
      },
      {
        id: 'rag',
        label: { fr: 'Pipeline RAG', en: 'RAG pipeline' },
        layout: {
          h: { rows: [40, 172, 276], vh: 352 },
          v: { rows: [34, 110, 186, 262, 338, 414], vh: 482 },
        },
        lanes: [
          {
            title: { fr: 'Indexation · une seule fois', en: 'Indexing · done once' },
            short: { fr: '1 · Indexation', en: '1 · Indexing' },
            from: 0,
          },
          {
            title: { fr: 'Question → réponse · à chaque requête', en: 'Question → answer · on every request' },
            short: { fr: '2 · Question → réponse', en: '2 · Question → answer' },
            from: 4,
          },
        ],
        nodes: [
          { id: 'docs', lane: 0, icon: 'doc', title: { fr: 'Docs Talend', en: 'Talend docs' }, subtitle: { fr: 'Documentation', en: 'Documentation' }, h: [0, 0], v: [0, 0] },
          { id: 'split', lane: 0, logo: 'langchain', title: { fr: 'Découpage', en: 'Text splitter' }, subtitle: { fr: 'Text splitter', en: 'LangChain' }, h: [1, 0], v: [0, 1] },
          { id: 'chunks', lane: 0, icon: 'layers', title: { fr: 'Chunks', en: 'Chunks' }, subtitle: { fr: 'Morceaux de texte', en: 'Pieces of text' }, h: [2, 0], v: [0, 2] },
          { id: 'emb', lane: 0, logo: 'openai', title: { fr: 'Embeddings', en: 'Embeddings' }, subtitle: { fr: 'OpenAI', en: 'OpenAI' }, h: [3, 0], v: [0, 3] },
          { id: 'db', lane: 0, logo: 'chroma', title: { fr: 'Base vectorielle', en: 'Vector store' }, subtitle: { fr: 'ChromaDB', en: 'ChromaDB' }, h: [4, 0], v: [0, 4] },
          { id: 'q', lane: 1, icon: 'user', title: { fr: 'Question', en: 'Question' }, subtitle: { fr: '« What is TMC? »', en: '“What is TMC?”' }, h: [0, 1], v: [1, 0] },
          { id: 'qemb', lane: 1, logo: 'openai', title: { fr: 'Embedding', en: 'Embedding' }, subtitle: { fr: 'de la question', en: 'of the question' }, h: [1, 1], v: [1, 1] },
          { id: 'search', lane: 1, icon: 'search', title: { fr: 'Recherche', en: 'Retrieval' }, subtitle: { fr: 'Sémantique', en: 'Semantic search' }, h: [2, 1], v: [1, 2] },
          { id: 'ctx', lane: 1, icon: 'docs', title: { fr: 'Contexte', en: 'Context' }, subtitle: { fr: 'Docs pertinents', en: 'Relevant documents' }, h: [3, 1], v: [1, 3] },
          { id: 'chain', lane: 1, logo: 'langchain', title: { fr: 'RetrievalQA', en: 'RetrievalQA' }, subtitle: { fr: 'LLM gpt-3.5-turbo', en: 'LLM gpt-3.5-turbo' }, h: [4, 1], v: [1, 4] },
          { id: 'ans', lane: 1, icon: 'chat', title: { fr: 'Réponse', en: 'Answer' }, subtitle: { fr: "À l'utilisateur", en: 'To the user' }, h: [4, 2], v: [1, 5] },
        ],
        edges: ['docs>split', 'split>chunks', 'chunks>emb', 'emb>db', 'q>qemb', 'qemb>search', 'db>search', 'search>ctx', 'ctx>chain', 'chain>ans'],
        steps: [
          {
            nodes: ['docs'],
            edges: [],
            caption: {
              fr: 'La documentation Talend est extraite et prétraitée.',
              en: 'The Talend documentation is extracted and preprocessed.',
            },
          },
          {
            nodes: ['split', 'chunks'],
            edges: ['docs>split', 'split>chunks'],
            caption: {
              fr: 'Un text splitter LangChain découpe chaque page en petits morceaux de texte (chunks).',
              en: 'A LangChain text splitter cuts every page into small pieces of text (chunks).',
            },
          },
          {
            nodes: ['emb'],
            edges: ['chunks>emb'],
            caption: {
              fr: 'Chaque chunk est transformé en vecteur (embedding) avec OpenAI.',
              en: 'Each chunk is turned into a vector (embedding) with OpenAI.',
            },
          },
          {
            nodes: ['db'],
            edges: ['emb>db'],
            caption: {
              fr: 'Les vecteurs sont stockés dans ChromaDB, la base vectorielle.',
              en: 'The vectors are stored in ChromaDB, the vector store.',
            },
          },
          {
            nodes: ['q'],
            edges: [],
            caption: {
              fr: 'Un utilisateur pose une question, par exemple « What is TMC? ».',
              en: 'A user asks a question, for example “What is TMC?”.',
            },
          },
          {
            nodes: ['qemb'],
            edges: ['q>qemb'],
            caption: {
              fr: 'La question est elle aussi transformée en vecteur avec OpenAI.',
              en: 'The question is also turned into a vector with OpenAI.',
            },
          },
          {
            nodes: ['search', 'db'],
            edges: ['qemb>search', 'db>search'],
            caption: {
              fr: 'La recherche sémantique compare ce vecteur à ceux stockés dans ChromaDB.',
              en: 'Semantic search compares this vector with the ones stored in ChromaDB.',
            },
          },
          {
            nodes: ['ctx'],
            edges: ['search>ctx'],
            caption: {
              fr: 'Les documents les plus pertinents sont retenus comme contexte.',
              en: 'The most relevant documents are kept as context.',
            },
          },
          {
            nodes: ['chain'],
            edges: ['ctx>chain'],
            caption: {
              fr: 'La chaîne RetrievalQA de LangChain place la question et le contexte dans un prompt template, puis interroge gpt-3.5-turbo.',
              en: 'The LangChain RetrievalQA chain puts the question and the context into a prompt template, then queries gpt-3.5-turbo.',
            },
          },
          {
            nodes: ['ans'],
            edges: ['chain>ans'],
            caption: {
              fr: "L'utilisateur reçoit une réponse fondée sur la documentation Talend.",
              en: 'The user gets an answer grounded in the Talend documentation.',
            },
          },
        ],
      },
    ],
  },
};
