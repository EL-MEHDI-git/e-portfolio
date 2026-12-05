// Animated architecture diagrams for project detail pages, keyed by project slug.
// Rendered by src/components/ArchitectureFlow.astro. Every node/step must come from material El Mehdi provided.
//
// An architecture has one or more VIEWS (tabs), e.g. a global/deployment view and a zoom on one part.
// Each view positions its nodes on a grid, twice: `h` = wide layout (desktop), `v` = narrow layout
// (phones/tablets), as [column, row]. Columns may be fractional (0.5 = between two columns); rows index
// into the view's `rows` (pixel y of each row). Containers (e.g. Docker around the app) are drawn
// around their member nodes, `level` = how many containers deep (1 = innermost).

import type { L10n } from '../i18n';

export type ArchIcon =
  | 'doc'
  | 'docs'
  | 'user'
  | 'layers'
  | 'search'
  | 'chat'
  | 'zoom'
  | 'mail'
  | 'tag'
  | 'split'
  | 'route'
  | 'agents'
  | 'scan'
  | 'shield'
  | 'pen'
  | 'send'
  | 'sliders'
  | 'server'
  | 'cpu';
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
  /** Custom [width, height] per layout (default: the layout's node size), e.g. for a record card. */
  size?: { h?: [number, number]; v?: [number, number] };
  /** Turns the node into a record card: one row per field, whose status pill changes with the steps. */
  fields?: ArchField[];
}

export type FieldTone = 'ok' | 'calc' | 'warn';

export interface ArchField {
  label: L10n;
  /** Status from step `at` (index in the view's steps) onwards; before the first one the row shows "…". */
  states: { at: number; tone: FieldTone; text: L10n }[];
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
  /** Draw the title at the bottom of the box instead of the top, per layout (when arrows enter from the top). */
  titleBottom?: { h?: boolean; v?: boolean };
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
  /** Node width, x of column 0 and column spacing (defaults: 170/31/192 wide, 160/4/196 narrow). */
  w?: number;
  x0?: number;
  step?: number;
}

export interface ArchView {
  id: string;
  label: L10n;
  layout: { h: LayoutSpec; v: LayoutSpec };
  /** Phases; `from` = index of the phase's first step. */
  lanes?: { title: L10n; short: L10n; from: number; /** Label position [x, y] per layout (default: above the lane's first node). */ pos?: { h?: [number, number]; v?: [number, number] } }[];
  /** Draw the lane labels inside the diagram, per layout (default true; the lane pills above always show). */
  laneLabels?: { h?: boolean; v?: boolean };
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
  // Source: El Mehdi's architecture schema (agentic part only). Company-internal systems, routes,
  // sub-agent and tool names are deliberately left out or replaced by generic labels.
  'agentic-relation-client': {
    views: [
      {
        id: 'overview',
        label: { fr: "Vue d'ensemble", en: 'Overview' },
        layout: {
          h: { rows: [44, 150, 190, 230, 290], vh: 382 },
          v: { rows: [34, 150, 226, 302, 400], vh: 470, vw: 400, w: 160, x0: 20, step: 200 },
        },
        containers: [
          { id: 'prod', title: { fr: '3 conteneurs Docker', en: '3 Docker containers' }, logo: 'docker', members: ['orch', 'mcp', 'console'], level: 1, titleBottom: { v: true } },
          { id: 'ai', title: { fr: 'Services IA internes', en: 'Internal AI services' }, members: ['qwen', 'ocr', 'langfuse'], level: 1 },
        ],
        nodes: [
          { id: 'chat', icon: 'chat', title: { fr: 'Conseiller', en: 'Advisor' }, subtitle: { fr: 'Chat · WebSocket', en: 'Chat · WebSocket' }, h: [0, 1], v: [0, 0] },
          { id: 'mail', icon: 'mail', title: { fr: 'Courrier entrant', en: 'Incoming mail' }, subtitle: { fr: 'Lu dès réception', en: 'Read on arrival' }, h: [0, 3], v: [1, 0] },
          { id: 'orch', icon: 'zoom', zoom: 'flow', title: { fr: 'Agent LangGraph', en: 'LangGraph agent' }, subtitle: { fr: 'Voir le détail →', en: 'See the details →' }, h: [1.2, 2], v: [0, 1] },
          { id: 'mcp', logo: 'mcp', title: { fr: 'Serveur MCP', en: 'MCP server' }, subtitle: { fr: '35 outils', en: '35 tools' }, h: [2.4, 2], v: [0, 2] },
          { id: 'console', icon: 'sliders', title: { fr: 'Console admin', en: 'Admin console' }, subtitle: { fr: 'Consignes · règles', en: 'Prompts · rules' }, h: [2.4, 4], v: [0, 3] },
          { id: 'si', icon: 'server', title: { fr: "Systèmes d'info", en: 'Info systems' }, subtitle: { fr: 'Accès par API', en: 'API access only' }, h: [4, 2], v: [1, 4] },
          { id: 'qwen', logo: 'qwen', title: { fr: 'Qwen 3.8 27B', en: 'Qwen 3.8 27B' }, subtitle: { fr: 'Servi par vLLM', en: 'Served by vLLM' }, h: [1.2, 0], v: [1, 1] },
          { id: 'ocr', icon: 'scan', title: { fr: 'OCR', en: 'OCR' }, subtitle: { fr: 'Chandra · GLM-OCR', en: 'Chandra · GLM-OCR' }, h: [2.4, 0], v: [1, 2] },
          { id: 'langfuse', logo: 'langfuse', title: { fr: 'Langfuse', en: 'Langfuse' }, subtitle: { fr: 'Traces des appels', en: 'Call traces' }, h: [3.6, 0], v: [1, 3] },
        ],
        edges: [
          { id: 'chat>orch', from: 'chat', to: 'orch', route: { h: 'hvh' } },
          { id: 'mail>orch', from: 'mail', to: 'orch', route: { h: 'hvh', v: 'vhv' } },
          { id: 'orch>mcp', from: 'orch', to: 'mcp', label: { fr: 'MCP', en: 'MCP' } },
          'orch>qwen',
          'mcp>ocr',
          { id: 'mcp>si', from: 'mcp', to: 'si', label: { fr: 'API', en: 'API' } },
          { id: 'mcp>langfuse', from: 'mcp', to: 'langfuse', off: { h: 50 } },
          'console>mcp',
        ],
        steps: [
          {
            nodes: ['chat', 'mail'],
            edges: [],
            caption: {
              fr: 'Les demandes arrivent par deux canaux : le chat du conseiller (WebSocket) et le courrier entrant, traité dès sa réception.',
              en: "Requests come in through two channels: the advisor's chat (WebSocket) and incoming mail, processed as soon as it arrives.",
            },
          },
          {
            nodes: ['orch'],
            edges: ['chat>orch', 'mail>orch'],
            containers: ['prod'],
            caption: {
              fr: "L'agent LangGraph orchestre : il classe la demande, la découpe si besoin et la confie à l'un de ses 9 sous-agents. Cliquez dessus pour le détail.",
              en: 'The LangGraph agent orchestrates: it classifies the request, splits it if needed and hands it to one of its 9 sub-agents. Click it for the details.',
            },
          },
          {
            nodes: ['qwen'],
            edges: ['orch>qwen'],
            containers: ['ai'],
            caption: {
              fr: 'Le modèle Qwen 3.8 27B, servi par vLLM via une API compatible OpenAI, sert à la classification, aux sous-agents et à la rédaction.',
              en: 'The Qwen 3.8 27B model, served by vLLM through an OpenAI-compatible API, powers classification, the sub-agents and drafting.',
            },
          },
          {
            nodes: ['mcp'],
            edges: ['orch>mcp'],
            caption: {
              fr: 'Les sous-agents agissent via un serveur MCP qui expose 35 outils, avec une chaîne de lecture des documents et des contrôles.',
              en: 'The sub-agents act through an MCP server exposing 35 tools, with a document-reading chain and checks.',
            },
          },
          {
            nodes: ['ocr'],
            edges: ['mcp>ocr'],
            caption: {
              fr: "Les documents sont lus par OCR (Chandra, GLM-OCR en secours) ; rien n'est écrit sur disque.",
              en: 'Documents are read with OCR (Chandra, with GLM-OCR as a fallback); nothing is written to disk.',
            },
          },
          {
            nodes: ['si'],
            edges: ['mcp>si'],
            caption: {
              fr: "Les données sont consultées dans les systèmes d'information, uniquement par API.",
              en: 'Data is read from the information systems, through APIs only.',
            },
          },
          {
            nodes: ['langfuse'],
            edges: ['mcp>langfuse'],
            caption: {
              fr: 'Chaque appel et chaque étape sont tracés dans Langfuse.',
              en: 'Every call and every step is traced in Langfuse.',
            },
          },
          {
            nodes: ['console'],
            edges: ['console>mcp'],
            caption: {
              fr: "Une console d'administration gère les consignes, les règles et le rôle de chaque outil, sur 9 écrans où tout est tracé.",
              en: "An admin console manages the instructions, the rules and each tool's role, across 9 screens where everything is logged.",
            },
          },
        ],
      },
      {
        id: 'flow',
        label: { fr: "Traitement d'une demande", en: 'Handling a request' },
        layout: {
          h: { rows: [40, 172], vh: 248 },
          v: { rows: [34, 110, 186, 262, 338], vh: 410 },
        },
        lanes: [
          {
            title: { fr: 'Orchestrateur · LangGraph', en: 'Orchestrator · LangGraph' },
            short: { fr: '1 · Orchestrateur', en: '1 · Orchestrator' },
            from: 0,
          },
          {
            title: { fr: 'Sous-agent · outils MCP', en: 'Sub-agent · MCP tools' },
            short: { fr: '2 · Sous-agent', en: '2 · Sub-agent' },
            from: 5,
          },
        ],
        nodes: [
          { id: 'req', lane: 0, icon: 'chat', title: { fr: 'Demande', en: 'Request' }, subtitle: { fr: 'Chat ou courrier', en: 'Chat or mail' }, h: [0, 0], v: [0, 0] },
          { id: 'cls', lane: 0, logo: 'qwen', title: { fr: 'Classification', en: 'Classification' }, subtitle: { fr: 'LLM · Qwen', en: 'LLM · Qwen' }, h: [1, 0], v: [0, 1] },
          { id: 'split', lane: 0, icon: 'split', title: { fr: 'Découpage', en: 'Splitting' }, subtitle: { fr: 'Demandes multiples', en: 'Multiple requests' }, h: [2, 0], v: [0, 2] },
          { id: 'route', lane: 0, icon: 'route', title: { fr: 'Routage', en: 'Routing' }, subtitle: { fr: 'Vers le bon agent', en: 'To the right agent' }, h: [3, 0], v: [0, 3] },
          { id: 'agents', lane: 0, logo: 'langgraph', title: { fr: 'Sous-agents', en: 'Sub-agents' }, subtitle: { fr: '9 domaines métier', en: '9 business domains' }, h: [4, 0], v: [0, 4] },
          { id: 'tools', lane: 1, logo: 'mcp', title: { fr: 'Outils MCP', en: 'MCP tools' }, subtitle: { fr: 'Données via API', en: 'Data via API' }, h: [4, 1], v: [1, 4] },
          { id: 'read', lane: 1, icon: 'scan', title: { fr: 'Lecture', en: 'Reading' }, subtitle: { fr: 'OCR · analyse · tri', en: 'OCR · analysis' }, h: [3, 1], v: [1, 3] },
          { id: 'check', lane: 1, icon: 'shield', title: { fr: 'Contrôles', en: 'Checks' }, subtitle: { fr: 'Qualifier · décider', en: 'Qualify · decide' }, h: [2, 1], v: [1, 2] },
          { id: 'draft', lane: 1, icon: 'pen', title: { fr: 'Rédaction', en: 'Drafting' }, subtitle: { fr: 'Adaptée au canal', en: 'Fits the channel' }, h: [1, 1], v: [1, 1] },
          { id: 'ans', lane: 1, icon: 'send', title: { fr: 'Réponse', en: 'Answer' }, subtitle: { fr: 'Tracée (Langfuse)', en: 'Traced (Langfuse)' }, h: [0, 1], v: [1, 0] },
        ],
        edges: ['req>cls', 'cls>split', 'split>route', 'route>agents', 'agents>tools', 'tools>read', 'read>check', 'check>draft', 'draft>ans'],
        steps: [
          {
            nodes: ['req'],
            edges: [],
            caption: {
              fr: 'Une demande arrive : message du conseiller dans le chat, ou courrier reçu.',
              en: "A request comes in: an advisor's chat message, or a letter received.",
            },
          },
          {
            nodes: ['cls'],
            edges: ['req>cls'],
            caption: {
              fr: "L'orchestrateur classe la demande : d'abord avec un XLM-RoBERTa fine-tuné, aujourd'hui avec un LLM (Qwen).",
              en: 'The orchestrator classifies the request: first with a fine-tuned XLM-RoBERTa, now with an LLM (Qwen).',
            },
          },
          {
            nodes: ['split'],
            edges: ['cls>split'],
            caption: {
              fr: 'Si le message contient plusieurs demandes, il les découpe pour les traiter une par une.',
              en: 'If the message contains several requests, it splits them to handle each one separately.',
            },
          },
          {
            nodes: ['route'],
            edges: ['split>route'],
            caption: {
              fr: 'Chaque demande est affinée, puis routée vers le sous-agent du bon domaine.',
              en: 'Each request is refined, then routed to the sub-agent for the right domain.',
            },
          },
          {
            nodes: ['agents'],
            edges: ['route>agents'],
            caption: {
              fr: '9 sous-agents spécialisés, chacun avec un graphe de nœuds propre à son processus métier.',
              en: '9 specialised sub-agents, each with its own graph of nodes following its business process.',
            },
          },
          {
            nodes: ['tools'],
            edges: ['agents>tools'],
            caption: {
              fr: 'Le sous-agent appelle les outils du serveur MCP pour consulter les données du dossier, uniquement par API.',
              en: "The sub-agent calls the MCP server's tools to read the case data, through APIs only.",
            },
          },
          {
            nodes: ['read'],
            edges: ['tools>read'],
            caption: {
              fr: 'Si la demande contient des documents, ils sont lus : OCR, analyse et tri.',
              en: 'If the request includes documents, they are read: OCR, analysis and sorting.',
            },
          },
          {
            nodes: ['check'],
            edges: ['read>check'],
            caption: {
              fr: 'Pour un dépôt de dossier, les contrôles qualifient, vérifient et décident.',
              en: 'For a file submission, the checks qualify, verify and decide.',
            },
          },
          {
            nodes: ['draft'],
            edges: ['check>draft'],
            caption: {
              fr: 'Le LLM rédige la réponse, avec une forme adaptée au canal.',
              en: 'The LLM drafts the answer, in a form suited to the channel.',
            },
          },
          {
            nodes: ['ans'],
            edges: ['draft>ans'],
            caption: {
              fr: 'La réponse est renvoyée ; chaque étape est tracée dans Langfuse.',
              en: 'The answer is sent back; every step is traced in Langfuse.',
            },
          },
        ],
      },
    ],
  },

  // Source: El Mehdi's description of DAAMSAKAN. Confidential by design: no document types, no detailed
  // field list, no names of the authorities or internal systems; only generic fields and checks.
  daamsakan: {
    views: [
      {
        id: 'overview',
        label: { fr: "Vue d'ensemble", en: 'Overview' },
        layout: {
          h: { rows: [70, 200], vh: 290 },
          v: { rows: [34, 146, 222, 334], vh: 404 },
        },
        containers: [{ id: 'auto', title: { fr: 'Automatisé', en: 'Automated' }, members: ['daam', 'table'], level: 1 }],
        nodes: [
          { id: 'batch', icon: 'docs', title: { fr: 'Lot de demandes', en: 'Batch of requests' }, subtitle: { fr: 'Chaque jour', en: 'Every day' }, h: [0, 0], v: [0.5, 0] },
          { id: 'daam', icon: 'zoom', zoom: 'detail', title: { fr: 'Pipeline IA', en: 'AI pipeline' }, subtitle: { fr: 'Voir le détail →', en: 'See the details →' }, h: [1.4, 0], v: [0.5, 1] },
          { id: 'table', icon: 'server', title: { fr: 'Table de suivi', en: 'Tracking table' }, subtitle: { fr: 'Trouvé / manquant', en: 'Found / missing' }, h: [2.7, 0], v: [0.5, 2] },
          { id: 'next', icon: 'send', title: { fr: 'Étape suivante', en: 'Next step' }, subtitle: { fr: 'Statut mis à jour', en: 'Status updated' }, h: [4.05, 0], v: [0, 3] },
          { id: 'review', icon: 'user', title: { fr: 'Revue humaine', en: 'Human review' }, subtitle: { fr: 'Champs manquants', en: 'Missing fields only' }, h: [2.7, 1], v: [1, 3] },
        ],
        edges: [
          { id: 'trigger', from: 'batch', to: 'daam', label: { fr: 'Déclenche', en: 'Triggers' } },
          { id: 'record', from: 'daam', to: 'table', label: { fr: 'Fiche', en: 'Record' } },
          { id: 'status', from: 'table', to: 'next', label: { fr: 'Statut', en: 'Status' }, route: { v: 'vhv' } },
          { id: 'missing', from: 'table', to: 'review', route: { v: 'vhv' } },
        ],
        steps: [
          {
            nodes: ['batch'],
            edges: [],
            caption: {
              fr: 'Chaque jour, un grand volume de demandes arrive par lots ; chaque demande contient 3 documents scannés.',
              en: 'Every day, a large volume of requests arrives in batches; each request contains 3 scanned documents.',
            },
          },
          {
            nodes: ['daam'],
            edges: ['trigger'],
            containers: ['auto'],
            caption: {
              fr: "L'arrivée d'un lot déclenche automatiquement le pipeline IA, au tout début du processus : lecture des documents (OCR) et extraction des informations par des modèles à base d'attention. Cliquez dessus pour le détail.",
              en: 'A new batch automatically triggers the AI pipeline, at the very start of the process: reading the documents (OCR) and extracting the information with attention-based models. Click it for the details.',
            },
          },
          {
            nodes: ['table'],
            edges: ['record'],
            containers: ['auto'],
            caption: {
              fr: 'Les informations extraites et contrôlées sont enregistrées dans la table de suivi, chaque champ marqué trouvé ou manquant.',
              en: 'The extracted and checked information is stored in the tracking table, with each field marked found or missing.',
            },
          },
          {
            nodes: ['next'],
            edges: ['status'],
            caption: {
              fr: 'Le statut de la demande est mis à jour, et elle passe à l’étape suivante du processus.',
              en: "The request's status is updated, and it moves on to the next step of the process.",
            },
          },
          {
            nodes: ['review'],
            edges: ['missing'],
            caption: {
              fr: 'La personne en charge ne vérifie que les champs manquants, au lieu de lire tous les documents.',
              en: 'The person in charge only checks the missing fields, instead of reading every document.',
            },
          },
        ],
      },
      {
        id: 'detail',
        label: { fr: "Traitement d'une demande", en: 'Processing a request' },
        layout: {
          h: { rows: [40, 112, 184, 290], vh: 372, w: 156, x0: 20, step: 190 },
          v: { rows: [34, 120, 206, 292, 534, 620], vh: 690 },
        },
        lanes: [
          { title: { fr: 'Lecture · OCR', en: 'Reading · OCR' }, short: { fr: '1 · Lecture', en: '1 · Reading' }, from: 0 },
          { title: { fr: 'Extraction · NER + QA', en: 'Extraction · NER + QA' }, short: { fr: '2 · Extraction', en: '2 · Extraction' }, from: 2 },
          { title: { fr: 'Contrôles & suivi', en: 'Checks & tracking' }, short: { fr: '3 · Contrôles', en: '3 · Checks' }, from: 4, pos: { h: [827.5, 27] } },
        ],
        laneLabels: { v: false },
        nodes: [
          { id: 'docs', lane: 0, icon: 'docs', title: { fr: 'Demande', en: 'Request' }, subtitle: { fr: '3 docs scannés', en: '3 scanned docs' }, h: [0, 1], v: [0.5, 0] },
          { id: 'tess', lane: 0, icon: 'scan', title: { fr: 'Tesseract', en: 'Tesseract' }, subtitle: { fr: 'OCR · français', en: 'OCR · French' }, h: [1, 0], v: [0, 1] },
          { id: 'paddle', lane: 0, icon: 'scan', title: { fr: 'PaddleOCR', en: 'PaddleOCR' }, subtitle: { fr: 'OCR · arabe', en: 'OCR · Arabic' }, h: [1, 2], v: [1, 1] },
          { id: 'cam', lane: 1, icon: 'cpu', title: { fr: 'CamemBERT', en: 'CamemBERT' }, subtitle: { fr: 'NER + QA · FR', en: 'NER + QA · FR' }, h: [2, 0], v: [0, 2] },
          { id: 'mbert', lane: 1, icon: 'cpu', title: { fr: 'mBERT', en: 'mBERT' }, subtitle: { fr: 'NER + QA · AR', en: 'NER + QA · AR' }, h: [2, 2], v: [1, 2] },
          {
            id: 'card',
            lane: 1,
            icon: 'tag',
            title: { fr: 'Fiche extraite', en: 'Extracted record' },
            subtitle: { fr: 'Une par demande', en: 'One per request' },
            h: [3, 0],
            v: [1 / 7, 3],
            size: { h: [200, 204], v: [300, 204] },
            fields: [
              {
                label: { fr: 'Nom', en: 'Name' },
                states: [
                  { at: 3, tone: 'ok', text: { fr: '✓ trouvé', en: '✓ found' } },
                  { at: 4, tone: 'ok', text: { fr: '✓ concorde', en: '✓ matches' } },
                ],
              },
              {
                label: { fr: 'CIN', en: 'CIN' },
                states: [
                  { at: 3, tone: 'ok', text: { fr: '✓ trouvé', en: '✓ found' } },
                  { at: 4, tone: 'ok', text: { fr: '✓ conforme', en: '✓ compliant' } },
                ],
              },
              {
                label: { fr: 'Bien immobilier', en: 'Property' },
                states: [
                  { at: 3, tone: 'ok', text: { fr: '✓ trouvé', en: '✓ found' } },
                  { at: 4, tone: 'ok', text: { fr: '✓ concorde', en: '✓ matches' } },
                ],
              },
              {
                label: { fr: 'Date', en: 'Date' },
                states: [
                  { at: 3, tone: 'ok', text: { fr: '✓ trouvé', en: '✓ found' } },
                  { at: 4, tone: 'calc', text: { fr: '→ délai calculé', en: '→ delay computed' } },
                ],
              },
              {
                label: { fr: 'Autre info', en: 'Other field' },
                states: [
                  { at: 3, tone: 'warn', text: { fr: '✗ manquant', en: '✗ missing' } },
                  { at: 6, tone: 'warn', text: { fr: '→ revue humaine', en: '→ human review' } },
                ],
              },
            ],
          },
          { id: 'checks', lane: 2, icon: 'shield', title: { fr: 'Contrôles', en: 'Checks' }, subtitle: { fr: '3 vérifications', en: '3 checks' }, h: [4.25, 1], v: [0.5, 4] },
          { id: 'table', lane: 2, icon: 'server', title: { fr: 'Table de suivi', en: 'Tracking table' }, subtitle: { fr: 'Statut mis à jour', en: 'Status updated' }, h: [4.25, 3], v: [0, 5] },
          { id: 'review', lane: 2, icon: 'user', title: { fr: 'Revue humaine', en: 'Human review' }, subtitle: { fr: 'Champs manquants', en: 'Missing fields only' }, h: [3, 3], v: [1, 5], size: { h: [200, 60] } },
        ],
        edges: [
          { id: 'docs>tess', from: 'docs', to: 'tess', route: { h: 'hvh', v: 'vhv' } },
          { id: 'docs>paddle', from: 'docs', to: 'paddle', route: { h: 'hvh', v: 'vhv' } },
          'tess>cam',
          'paddle>mbert',
          { id: 'cam>card', from: 'cam', to: 'card', route: { h: 'hvh', v: 'vhv' } },
          { id: 'mbert>card', from: 'mbert', to: 'card', route: { h: 'hvh', v: 'vhv' } },
          'card>checks',
          { id: 'checks>table', from: 'checks', to: 'table', route: { v: 'vhv' } },
          'table>review',
        ],
        steps: [
          {
            nodes: ['docs'],
            edges: [],
            caption: {
              fr: 'Une demande arrive avec 3 documents scannés, en français ou en arabe.',
              en: 'A request comes in with 3 scanned documents, in French or Arabic.',
            },
          },
          {
            nodes: ['tess', 'paddle'],
            edges: ['docs>tess', 'docs>paddle'],
            caption: {
              fr: "L'OCR transforme les scans en texte, avec le bon moteur pour chaque langue : Tesseract pour le français, PaddleOCR pour l'arabe.",
              en: 'OCR turns the scans into text, with the right engine for each language: Tesseract for French, PaddleOCR for Arabic.',
            },
          },
          {
            nodes: ['cam', 'mbert'],
            edges: ['tess>cam', 'paddle>mbert'],
            caption: {
              fr: "Des modèles encodeurs fine-tunés sur la NER et le question answering extraient les informations : CamemBERT pour le français, mBERT pour l'arabe.",
              en: 'Encoder models fine-tuned on NER and question answering extract the information: CamemBERT for French, mBERT for Arabic.',
            },
          },
          {
            nodes: ['card'],
            edges: ['cam>card', 'mbert>card'],
            caption: {
              fr: 'Les informations extraites remplissent la fiche de la demande : chaque champ est marqué trouvé ou manquant.',
              en: "The extracted information fills in the request's record: each field is marked found or missing.",
            },
          },
          {
            nodes: ['checks', 'card'],
            edges: ['card>checks'],
            caption: {
              fr: 'Contrôles : comparaison avec les données de référence, conformité de la CIN et calcul du délai de traitement à partir de la date.',
              en: 'Checks: comparison with reference data, CIN compliance, and the processing time computed from the date.',
            },
          },
          {
            nodes: ['table'],
            edges: ['checks>table'],
            caption: {
              fr: "Les résultats sont enregistrés dans la table de suivi, et la demande passe à l'étape suivante du processus.",
              en: 'The results are stored in the tracking table, and the request moves on to the next step of the process.',
            },
          },
          {
            nodes: ['review', 'card'],
            edges: ['table>review'],
            caption: {
              fr: "Seuls les champs manquants partent en revue humaine : plus besoin de relire tous les documents.",
              en: 'Only the missing fields go to human review: nobody has to read every document anymore.',
            },
          },
        ],
      },
    ],
  },
};
