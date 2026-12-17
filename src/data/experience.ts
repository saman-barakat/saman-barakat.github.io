import type { EducationItem, ExperienceItem } from '../types';

/** Professional experience — newest first. */
export const experience: ExperienceItem[] = [
  {
    organization: 'BCN-AIM, University of Barcelona',
    role: 'AI Engineer / Research Collaborator',
    location: 'Barcelona, Spain',
    start: '04/2026',
    end: '09/2026',
    points: [
      'Developing a Retrieval-Augmented Generation (RAG) system for knowledge-intensive technical guidelines using LLMs.',
      'Designing AI pipelines for document processing, semantic representation, embedding generation and vector-based retrieval.',
      'Investigating LLM-based retrieval and question-answering strategies with LlamaIndex and vector databases.',
      'Optimising retrieval through systematic experiments on chunking strategies, embedding models and retrieval parameters.',
    ],
    tags: ['RAG', 'LLMs', 'LlamaIndex', 'Vector DBs'],
  },
  {
    organization: 'SCORE Lab, University of Seville',
    role: 'Postdoctoral Researcher',
    location: 'Seville, Spain',
    start: '03/2025',
    end: '09/2026',
    points: [
      'Researched the application of LLMs to Software Engineering and Software Testing through systematic experimentation and evaluation.',
      'Collaborated with PhD researchers on LLM-based research and contributed to peer-reviewed publications.',
      'Investigated LLMs for automating and enhancing software development and testing activities.',
    ],
    tags: ['LLMs for SE', 'Software Testing', 'Empirical SE'],
  },
  {
    organization: 'SCORE Lab, University of Seville',
    role: 'PhD Student',
    location: 'Seville, Spain',
    start: '04/2021',
    end: '03/2025',
    points: [
      'Automated the management of inter-parameter dependencies in Web APIs, improving reliability and maintainability of API-based systems.',
      'Developed the IDL Tool Suite for automated reasoning, validation and code generation; added new analysis operations to IDLReasoner and created IDLPlayground.',
      'Engineered extensions and prototypes for Spring Cloud Gateway and OpenAPI Generator, bridging research and industrial-grade tools.',
      'Published in leading venues (e.g. ICSOC, ICWE) through international collaborations.',
    ],
    tags: ['Web APIs', 'OpenAPI', 'Java', 'Automated Reasoning'],
  },
  {
    organization: 'University of Duhok',
    role: 'Lecturer',
    location: 'Duhok, Iraq',
    start: '12/2015',
    end: '04/2021',
    points: [
      'Taught Object-Oriented Programming (Java), Algorithms and Complexity, and advanced programming concepts.',
      'Supervised undergraduate thesis projects and mentored students in software engineering practices.',
      'Published research on algorithm performance, Java iteration methods and microservices performance.',
    ],
    tags: ['Teaching', 'Java', 'Algorithms'],
  },
  {
    organization: 'University of Zakho',
    role: 'Lecturer',
    location: 'Zakho, Iraq',
    start: '10/2012',
    end: '12/2015',
    points: [
      'Delivered undergraduate courses in Object-Oriented Programming and C#.',
      'Designed and implemented a RESTful non-repudiation service, resulting in a peer-reviewed publication.',
      'Developed an information management system for a private company together with students.',
    ],
    tags: ['Teaching', 'C#', 'REST'],
  },
  {
    organization: 'University of Duhok',
    role: 'Teaching Assistant',
    location: 'Duhok, Iraq',
    start: '10/2008',
    end: '09/2011',
    points: [
      'Supported teaching and laboratory sessions: materials, demonstrations and student supervision.',
      'Assisted with tutorials and grading, providing academic and technical guidance.',
    ],
    tags: ['Teaching'],
  },
];

/** Education — newest first. */
export const education: EducationItem[] = [
  {
    degree: 'PhD in Software Engineering',
    institution: 'University of Seville',
    location: 'Seville, Spain',
    start: '04/2021',
    end: '03/2025',
    note: 'SCORE Lab — automated management of inter-parameter dependencies in Web APIs.',
  },
  {
    degree: 'MSc in Advanced Computer Science',
    institution: 'Newcastle University',
    location: 'Newcastle, United Kingdom',
    start: '09/2011',
    end: '08/2012',
  },
  {
    degree: 'BSc in Computer Science',
    institution: 'University of Duhok',
    location: 'Duhok, Iraq',
    start: '10/2005',
    end: '08/2008',
  },
];
