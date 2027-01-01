import type { Project } from '../types';

/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS
 *  To add a project, copy one entry and edit it. That's all.
 *
 *  links: only the links you fill in are shown as buttons.
 *    github — repository URL
 *    demo   — live application URL
 *    docs   — documentation URL
 *    paper  — research paper URL
 *
 *  image: put a file in /public/images/projects/ and reference it
 *         as '/images/projects/<file>'. SVG, PNG, JPG and WebP work.
 *
 *  animation (optional): a short video of the same illustration, rendered
 *         from /animations. It plays once when the card scrolls into view.
 *
 *  featured: true → shown on the home page (keep 3–4 featured).
 * ─────────────────────────────────────────────────────────────
 */

// Links come from the CV and the official IDL project website (isa-group.github.io/IDL).
export const projects: Project[] = [
  {
    slug: 'idl-tool-suite',
    seoTitle: 'IDL Tool Suite: API parameter dependency tools',
    seoDescription: 'Open-source tools to specify, validate and enforce inter-parameter dependencies in REST APIs and OpenAPI specifications, by Saman Barakat.',
    title: 'IDL Tool Suite',
    summary:
      'An open-source toolchain for specifying, validating and enforcing inter-parameter dependencies in REST APIs.',
    description: [
      'Web APIs often impose constraints between their input parameters — for example, two parameters that cannot be used together, or one that is only required when another is present. These inter-parameter dependencies are usually documented informally, if at all, which makes APIs harder to use correctly and harder to test.',
      'The IDL Tool Suite makes these dependencies first-class. It is built around IDL (Inter-parameter Dependency Language), a domain-specific language for describing dependencies, and provides a toolchain that covers the whole lifecycle: IDL Gateway (a dependency-aware API gateway), IDLGen (an OpenAPI Generator extension that produces dependency-aware client and server stubs), IDL Reasoner API (real-time request validation with automated corrections) and IDL Playground (a web editor).',
      'My role: I developed the Java tooling, wrote and improved the documentation, and built the project website. The suite was published in SoftwareX.',
    ],
    highlights: [
      'IDL Gateway — dependency-aware API gateway',
      'IDLGen — dependency-aware client and server stubs',
      'IDL Reasoner API — real-time validation with automated corrections',
      'IDL Playground — web editor for IDL',
    ],
    categories: ['API Engineering', 'Research Tools', 'Software Engineering', 'Open Source'],
    tech: ['Java', 'Spring Boot', 'OpenAPI Generator', 'JavaScript', 'OpenAPI', 'Automated Reasoning'],
    status: 'Stable',
    year: '2021–2025',
    image: '/images/projects/idl-tool-suite.svg',
    animation: '/animations/idl-tool-suite.mp4',
    context: 'PhD research · SCORE Lab, University of Seville',
    featured: true,
    links: {
      github: 'https://github.com/isa-group/IDL',
      demo: 'http://idl.us.es/playground/',
      docs: 'https://isa-group.github.io/IDL/docs/idl/introduction',
      paper: 'https://www.sciencedirect.com/science/article/pii/S2352711024003686',
    },
    repositories: [
      { label: 'Project website', url: 'https://isa-group.github.io/IDL/' },
      { label: 'IDL (language)', url: 'https://github.com/isa-group/IDL' },
      { label: 'IDL Gateway', url: 'https://github.com/saman-barakat/IDLGateway' },
      { label: 'IDLGen', url: 'https://github.com/saman-barakat/openapi-generator/tree/IDLGen-extension' },
      { label: 'IDL Reasoner API', url: 'https://github.com/saman-barakat/IDLReasonerAPI' },
      { label: 'IDL Playground', url: 'https://github.com/saman-barakat/IDLPlayground' },
    ],
  },
  {
    slug: 'future-rag',
    seoTitle: 'FUTURE-RAG: question answering with RAG',
    seoDescription: 'A retrieval-augmented generation (RAG) system built with LlamaIndex, ChromaDB and FastAPI to answer questions about the FUTURE-AI guideline.',
    title: 'FUTURE-RAG',
    summary:
      'A modular Retrieval-Augmented Generation system that answers questions grounded in the FUTURE-AI guideline.',
    description: [
      'FUTURE-RAG is a modular Retrieval-Augmented Generation system that answers questions grounded in the FUTURE-AI guideline. Instead of searching a long technical guideline by hand, users ask questions in natural language and receive answers based on the relevant passages.',
      'It combines semantic retrieval — Hugging Face embeddings and a persistent ChromaDB vector store, orchestrated with LlamaIndex — with an LLM for answer generation, exposed through a FastAPI service. The pipeline covers document processing and chunking, embedding generation, vector retrieval and systematic experiments on chunking strategies, embedding models and retrieval parameters.',
    ],
    highlights: [
      'Document processing and chunking pipeline',
      'Hugging Face embeddings with a persistent ChromaDB store',
      'Vector-based information retrieval',
      'LLM-based question answering grounded in the guideline',
      'Retrieval experimentation and evaluation',
    ],
    categories: ['AI Engineering', 'RAG Applications', 'Open Source'],
    tech: ['Python', 'LlamaIndex', 'ChromaDB', 'FastAPI', 'DeepSeek', 'Hugging Face'],
    status: 'In development',
    year: '2026',
    image: '/images/projects/future-rag.svg',
    animation: '/animations/future-rag.mp4',
    context: 'BCN-AIM · University of Barcelona',
    featured: true,
    links: {
      github: 'https://github.com/saman-barakat/future-rag',
      demo: '', // add a live application URL when one is available
    },
  },
  {
    slug: 'idlgen',
    seoTitle: 'IDLGen: OpenAPI Generator extension',
    seoDescription: 'Generate API clients and server stubs that validate inter-parameter dependencies, with an open-source extension of OpenAPI Generator.',
    title: 'IDLGen',
    summary:
      'An OpenAPI Generator extension that produces dependency-aware client and server stubs from IDL-annotated specifications.',
    description: [
      'IDLGen extends OpenAPI Generator so that inter-parameter dependencies declared in an API specification are turned into working validation code automatically.',
      'Developers keep describing their API in OpenAPI, annotate it with IDL dependencies, and obtain generated client and server stubs that enforce those constraints — removing a source of tedious, error-prone hand-written validation logic.',
    ],
    highlights: [
      'Extension of OpenAPI Generator',
      'Dependency-aware client and server stubs',
      'Reduces hand-written, error-prone validation logic',
    ],
    categories: ['API Engineering', 'Software Engineering', 'Research Tools', 'Open Source'],
    tech: ['Java', 'OpenAPI', 'OpenAPI Generator', 'Code Generation'],
    status: 'Research prototype',
    year: '2022–2023',
    image: '/images/projects/idlgen.svg',
    animation: '/animations/idlgen.mp4',
    context: 'Part of the IDL Tool Suite',
    featured: true,
    links: {
      github: 'https://github.com/saman-barakat/openapi-generator/tree/IDLGen-extension',
      paper: 'https://link.springer.com/chapter/10.1007/978-3-031-48421-6_11',
    },
  },
  {
    slug: 'idlplayground',
    seoTitle: 'IDL Playground: API dependency editor',
    seoDescription: 'Write and analyse inter-parameter dependencies for REST APIs in your browser, with no installation. A free web editor for IDL.',
    title: 'IDL Playground',
    summary: 'A web editor for writing and analysing API inter-parameter dependencies directly in the browser.',
    description: [
      'IDL Playground is a web editor for inter-parameter dependencies. Users write dependencies in IDL and immediately run analysis operations on them — checking consistency, detecting problems and exploring valid requests — without installing anything.',
      'It is designed for learning, teaching and quick prototyping, and it lowers the barrier to trying the IDL Tool Suite.',
    ],
    highlights: ['Write and analyse IDL in the browser', 'Instant feedback from the reasoning engine', 'No installation required'],
    categories: ['API Engineering', 'Research Tools', 'Web Applications', 'Open Source'],
    tech: ['JavaScript', 'Web Application', 'IDL', 'IDL Reasoner API'],
    status: 'Stable',
    year: '2023',
    image: '/images/projects/idlplayground.svg',
    animation: '/animations/idlplayground.mp4',
    context: 'Part of the IDL Tool Suite',
    featured: true,
    links: {
      demo: 'http://idl.us.es/playground/',
      github: 'https://github.com/saman-barakat/IDLPlayground',
      paper: 'https://link.springer.com/chapter/10.1007/978-981-97-0989-2_26',
    },
  },
  {
    slug: 'idlreasoner',
    seoTitle: 'IDL Reasoner API: request validation',
    seoDescription: 'Validate API requests against inter-parameter dependencies in real time and get automated corrections. Open-source web API in Java.',
    title: 'IDL Reasoner API',
    summary: 'A web API for real-time validation of requests against inter-parameter dependencies, with automated corrections.',
    description: [
      'IDL Reasoner API exposes the IDLReasoner analysis engine as a web service. It validates API requests against their inter-parameter dependencies in real time and, when a request is invalid, proposes automated corrections.',
      'IDLReasoner translates IDL dependencies into a constraint problem. As part of my PhD I designed and implemented new analysis operations in it, extending what can be checked automatically — for example whether a set of dependencies is consistent, whether some parameters can never be used, and whether a specific request satisfies all constraints.',
    ],
    highlights: [
      'Real-time request validation',
      'Automated corrections for invalid requests',
      'Consistency and dead-parameter analysis',
      'Interactive Swagger UI',
    ],
    categories: ['API Engineering', 'Research Tools', 'Software Engineering', 'Open Source'],
    tech: ['Java', 'Spring Boot', 'Automated Reasoning', 'Constraint Solving', 'IDL'],
    status: 'Stable',
    year: '2021–2025',
    image: '/images/projects/idlreasoner.svg',
    animation: '/animations/idlreasoner.mp4',
    context: 'Part of the IDL Tool Suite',
    links: {
      github: 'https://github.com/saman-barakat/IDLReasonerAPI',
      demo: 'http://idl.us.es/reasonerapi/swagger-ui/index.html',
      paper: 'https://www.sciencedirect.com/science/article/pii/S2352711024003686',
    },
  },
  {
    slug: 'dependency-aware-api-gateway',
    seoTitle: 'IDL Gateway: dependency-aware API gateway',
    seoDescription: 'A Spring Cloud Gateway extension that rejects API requests with invalid parameter combinations before they reach the backend.',
    title: 'IDL Gateway',
    summary: 'A dependency-aware API gateway that validates inter-parameter dependencies before requests reach the backend.',
    description: [
      'API gateways sit in front of services and are a natural place to reject invalid requests early. IDL Gateway extends Spring Cloud Gateway so that requests are validated against the inter-parameter dependencies of the target API before they reach the backend.',
      'The approach centralises dependency validation, reduces duplicated logic across services, and was evaluated in research published in Computer Standards & Interfaces.',
    ],
    highlights: ['Spring Cloud Gateway extension', 'Early rejection of invalid requests', 'Centralised dependency validation'],
    categories: ['API Engineering', 'Software Engineering', 'Research Tools', 'Open Source'],
    tech: ['Java', 'Spring Cloud Gateway', 'Spring Boot', 'Microservices'],
    status: 'Research prototype',
    year: '2023–2025',
    image: '/images/projects/api-gateway.svg',
    animation: '/animations/api-gateway.mp4',
    context: 'Part of the IDL Tool Suite',
    links: {
      github: 'https://github.com/saman-barakat/IDLGateway',
      paper: 'https://www.sciencedirect.com/science/article/abs/pii/S092054892500039X',
    },
  },
];

/** Category filter buttons on the Projects page, in display order. */
export const projectCategories = [
  'AI Engineering',
  'RAG Applications',
  'Software Engineering',
  'API Engineering',
  'Research Tools',
  'Open Source',
  'Web Applications',
] as const;
