import type { Publication } from '../types';

/**
 * ─────────────────────────────────────────────────────────────
 *  PUBLICATIONS
 *  To add a publication, copy an entry and edit it. The page groups
 *  by year automatically and builds BibTeX from these fields.
 *
 *  Titles, authors, venues and years are taken from the CV.
 *  `url` values are the links in the CV. `doi` is only filled in where
 *  the DOI appears directly in that link. Add `pdf`, `scholar` or an
 *  `abstract` whenever you like — empty fields are simply not shown.
 * ─────────────────────────────────────────────────────────────
 */

/** Your name as it appears in author lists — it is highlighted automatically. */
export const highlightAuthor = 'Saman Barakat';

export const publications: Publication[] = [
  // ── 2026 ────────────────────────────────────────────────
  {
    id: 'romeroarjona2026compsac',
    title: 'When AI Joins the Team: Understanding Human-Agent Collaboration in Pull Requests',
    authors: ['Romero-Arjona, M.', 'Saman Barakat', 'Martin-Lopez, A.', 'Sánchez, A. B.', 'Bavota, G.', 'Segura, S.'],
    year: 2026,
    venue: 'IEEE Annual Computers, Software, and Applications Conference (COMPSAC)',
    venueShort: 'COMPSAC 2026',
    type: 'Conference',
    publisher: 'IEEE',
    url: 'https://ieeexplore.ieee.org/abstract/document/11645463',
  },
  {
    id: 'salih2026regulatory',
    title: 'Regulatory Approval Is Not Enough: Gaps in Trustworthy AI Reporting in FDA-Cleared Medical Devices',
    authors: [
      'Ahmed M Salih',
      'Oliver Díaz',
      'Alejandro Guzman',
      'Noah Marquez Vara',
      'Fotios Avgoustidis',
      'Rituraj Singh',
      'Saman Barakat',
      'Zahra Raisi-Estabragh',
      'Karim Lekadir',
    ],
    year: 2026,
    venue: 'arXiv',
    venueShort: 'arXiv',
    type: 'Preprint',
    url: 'https://arxiv.org/abs/2608.12360',
  },
  {
    id: 'romeroarjona2026tosem',
    title: 'The Rise of Language Models in Mining Software Repositories: A Survey',
    authors: ['Romero-Arjona, M.', 'Saman Barakat', 'Sánchez, A. B.', 'Segura, S.'],
    year: 2026,
    venue: 'ACM Transactions on Software Engineering and Methodology',
    venueShort: 'TOSEM',
    type: 'Journal',
    publisher: 'ACM',
    doi: '10.1145/3861019',
    url: 'https://dl.acm.org/doi/pdf/10.1145/3861019',
  },

  // ── 2025 ────────────────────────────────────────────────
  {
    id: 'barakat2025gateways',
    title: 'Validation of inter-parameter dependencies in API gateways',
    authors: ['Saman Barakat', 'Segura, S.'],
    year: 2025,
    venue: 'Computer Standards & Interfaces',
    venueShort: 'CS&I',
    type: 'Journal',
    publisher: 'Elsevier',
    url: 'https://www.sciencedirect.com/science/article/abs/pii/S092054892500039X',
    abstract:
      'Studies how API gateways can validate inter-parameter dependencies of the APIs they expose, rejecting invalid requests before they reach backend services.',
    project: 'dependency-aware-api-gateway',
  },
  {
    id: 'barakat2025softwarex',
    title: 'The IDL tool suite: Specifying and analyzing inter-parameter dependencies in web APIs',
    authors: ['Saman Barakat', 'Martin-Lopez, A.', 'Müller, C.', 'Segura, S.', 'Ruiz-Cortés, A.'],
    year: 2025,
    venue: 'SoftwareX',
    venueShort: 'SoftwareX',
    type: 'Journal',
    publisher: 'Elsevier',
    url: 'https://www.sciencedirect.com/science/article/pii/S2352711024003686',
    abstract:
      'Presents the IDL Tool Suite, a set of tools for specifying inter-parameter dependencies in Web APIs and analysing them automatically, including reasoning, validation and code generation.',
    project: 'idl-tool-suite',
  },

  // ── 2023 ────────────────────────────────────────────────
  {
    id: 'barakat2023icsocdemo',
    title: 'The IDL tool suite: Inter-parameter dependency management in web APIs',
    authors: ['Saman Barakat', 'Martin-Lopez, A.', 'Müller, C.', 'Segura, S.'],
    year: 2023,
    venue: 'International Conference on Service-Oriented Computing (ICSOC 2023 – Tool Demo)',
    venueShort: 'ICSOC 2023',
    type: 'Tool Demo',
    publisher: 'Springer',
    doi: '10.1007/978-981-97-0989-2_26',
    url: 'https://link.springer.com/chapter/10.1007/978-981-97-0989-2_26',
    abstract: 'Tool demonstration of the IDL Tool Suite for managing inter-parameter dependencies in Web APIs.',
    project: 'idlplayground',
  },
  {
    id: 'barakat2023idlgen',
    title: 'IDLGen: Automated code generation for inter-parameter dependencies in web APIs',
    authors: ['Saman Barakat', 'Sánchez, A. B.', 'Segura, S.'],
    year: 2023,
    venue: 'International Conference on Service-Oriented Computing (ICSOC 2023)',
    venueShort: 'ICSOC 2023',
    type: 'Conference',
    publisher: 'Springer',
    doi: '10.1007/978-3-031-48421-6_11',
    url: 'https://link.springer.com/chapter/10.1007/978-3-031-48421-6_11',
    abstract:
      'Introduces IDLGen, which extends OpenAPI-based code generation to produce validation code for the inter-parameter dependencies declared in an API specification.',
    project: 'idlgen',
  },
  {
    id: 'barakat2023jcis',
    title: 'Toward dependency-aware API gateways',
    authors: ['Saman Barakat', 'Sánchez, A. B.', 'Segura, S.'],
    year: 2023,
    venue: 'Jornadas de Ingeniería de Ciencia e Ingeniería de Servicios (JCIS 2023)',
    venueShort: 'JCIS 2023',
    type: 'Conference',
    url: 'https://hdl.handle.net/11705/JCIS/2023/2165',
    project: 'dependency-aware-api-gateway',
  },

  // ── 2022 ────────────────────────────────────────────────
  {
    id: 'barakat2022wesoacs',
    title: 'Specification-driven code generation for inter-parameter dependencies in web APIs',
    authors: ['Saman Barakat', 'Barba Roque, E.', 'Sánchez, A. B.', 'Segura, S.'],
    year: 2022,
    venue: 'Service-Oriented Computing – ICSOC 2022 Workshops (WESOACS 2022)',
    venueShort: 'WESOACS 2022',
    type: 'Workshop',
    publisher: 'Springer',
    doi: '10.1007/978-3-031-26507-5_21',
    url: 'https://link.springer.com/chapter/10.1007/978-3-031-26507-5_21',
  },
  {
    id: 'barakat2022jcis',
    title: 'Automated code generation for inter-parameter dependencies in REST APIs',
    authors: ['Saman Barakat', 'Barba Roque, E.', 'Sánchez Jerez, A. B.', 'Segura, S.'],
    year: 2022,
    venue: 'Jornadas de Ingeniería de Ciencia e Ingeniería de Servicios (JCIS 2022)',
    venueShort: 'JCIS 2022',
    type: 'Conference',
    url: 'https://hdl.handle.net/11705/JCIS/2022/027',
  },

  // ── 2021 ────────────────────────────────────────────────
  {
    id: 'hassan2021serverless',
    title: 'Survey on serverless computing',
    authors: ['Hassan, H. B.', 'Saman Barakat', 'Sarhan, Q. I.'],
    year: 2021,
    venue: 'Journal of Cloud Computing: Advances, Systems and Applications',
    venueShort: 'J. Cloud Computing',
    type: 'Journal',
    publisher: 'Springer',
    volume: '10',
    issue: '1',
    doi: '10.1186/s13677-021-00253-7',
    url: 'https://journalofcloudcomputing.springeropen.com/articles/10.1186/s13677-021-00253-7',
  },

  // ── 2020 ────────────────────────────────────────────────
  {
    id: 'dawod2020stringmatching',
    title: 'Empirical performance evaluation of Knuth–Morris–Pratt and Boyer–Moore string matching algorithms',
    authors: ['Dawod, S. S.', 'Saman Barakat'],
    year: 2020,
    venue: 'Journal of Duhok University',
    type: 'Journal',
    volume: '23',
    issue: '1',
  },

  // ── 2018 ────────────────────────────────────────────────
  {
    id: 'barakat2018java',
    title: 'Performance evaluation of list iteration methods in Java: An empirical study',
    authors: ['Saman Barakat', 'Sarhan, Q. I.'],
    year: 2018,
    venue: 'Innovaciencia',
    type: 'Journal',
    volume: '6',
    issue: '1',
    pages: '1–6',
  },

  // ── 2017 ────────────────────────────────────────────────
  {
    id: 'barakat2017microservices',
    title: 'Monitoring and analysis of microservices performance',
    authors: ['Saman Barakat'],
    year: 2017,
    venue: 'Journal of Computer Science and Control Systems',
    type: 'Journal',
    volume: '10',
    issue: '1',
    pages: '19–22',
  },
];
