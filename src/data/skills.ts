import type { SkillGroup } from '../types';

/** Technical skills, grouped. Icons: see src/lib/icons.ts */
export const skillGroups: SkillGroup[] = [
  {
    title: 'AI Engineering',
    icon: 'BrainCircuit',
    skills: ['LLM Integration', 'Prompt Engineering', 'RAG', 'Embeddings', 'Vector Databases', 'LlamaIndex', 'OpenAI API', 'DeepSeek API'],
  },
  {
    title: 'AI & Intelligent Systems',
    icon: 'Bot',
    skills: ['Machine Learning', 'Model Evaluation', 'AI Agents', 'Multi-Agent Systems', 'Tool Usage', 'MCP Frameworks', 'LangChain', 'CrewAI', 'Scikit-learn', 'TensorFlow', 'PyTorch'],
  },
  {
    title: 'Software Engineering',
    icon: 'Code',
    skills: ['Java', 'Python', 'JavaScript', 'Spring Boot', 'REST APIs', 'FastAPI', 'OpenAPI', 'Microservices Architecture'],
  },
  {
    title: 'Data & Databases',
    icon: 'Database',
    skills: ['MySQL', 'PostgreSQL', 'SQL Server', 'MongoDB', 'Vector Databases', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
];
