import type { SkillCategory, SkillItem } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  'All Skills',
  'Programming',
  'AI & LLM',
  'Backend',
  'Frontend',
  'Databases',
  'Cloud & DevOps',
  'Quality Engineering',
  'Security',
];

export const skillsData: SkillItem[] = [
  // Programming
  { name: 'Python', category: 'Programming', description: 'Primary backend, AI, and automation language' },
  { name: 'TypeScript', category: 'Programming', description: 'Strict typed frontend and full-stack development' },
  { name: 'JavaScript', category: 'Programming', description: 'Web applications and Node.js services' },
  { name: 'Java', category: 'Programming', description: 'Object-oriented desktop and backend systems' },
  { name: 'SQL', category: 'Programming', description: 'Relational queries, schema design, and migrations' },
  { name: 'Go', category: 'Programming', description: 'Systems and backend programming' },

  // AI & LLM
  { name: 'Retrieval-Augmented Generation', category: 'AI & LLM', description: 'Grounded document retrieval and Q&A pipelines' },
  { name: 'LangChain', category: 'AI & LLM', description: 'Document splitting, chains, and LLM orchestration' },
  { name: 'Ollama', category: 'AI & LLM', description: 'Local LLM inference and model serving' },
  { name: 'llama.cpp', category: 'AI & LLM', description: 'Local C/C++ LLM inference runtime' },
  { name: 'GGUF Quantization', category: 'AI & LLM', description: 'Quantized local model packaging and execution' },
  { name: 'MedGemma', category: 'AI & LLM', description: 'Multimodal medical document and X-ray analysis' },
  { name: 'Qwen2.5', category: 'AI & LLM', description: 'Open-weight LLM workflows and evaluation' },
  { name: 'Embeddings', category: 'AI & LLM', description: 'Dense vector representations for semantic search' },
  { name: 'Vector Search', category: 'AI & LLM', description: 'Similarity retrieval over indexed document chunks' },
  { name: 'Prompt Engineering', category: 'AI & LLM', description: 'Structured extraction and instruction tuning' },
  { name: 'Token Metering', category: 'AI & LLM', description: 'Tracking token usage and inference budgets' },

  // Backend
  { name: 'FastAPI', category: 'Backend', description: 'High-performance async Python REST APIs' },
  { name: 'Pydantic', category: 'Backend', description: 'Schema validation and typed settings' },
  { name: 'Node.js', category: 'Backend', description: 'JavaScript server runtime' },
  { name: 'Express.js', category: 'Backend', description: 'RESTful API routing and middleware' },
  { name: 'REST APIs', category: 'Backend', description: 'Contract-driven HTTP service design' },
  { name: 'SQLAlchemy', category: 'Backend', description: 'Python ORM and database session management' },
  { name: 'Alembic', category: 'Backend', description: 'Schema versioning and database migrations' },

  // Frontend
  { name: 'Next.js', category: 'Frontend', description: 'React full-stack and App Router applications' },
  { name: 'React', category: 'Frontend', description: 'Component-driven interactive web UIs' },
  { name: 'Tailwind CSS', category: 'Frontend', description: 'Utility-first responsive design systems' },
  { name: 'HTML', category: 'Frontend', description: 'Semantic, accessible document markup' },
  { name: 'CSS', category: 'Frontend', description: 'Modern layout, grid, and custom properties' },

  // Databases
  { name: 'Azure SQL', category: 'Databases', description: 'Managed relational cloud database' },
  { name: 'PostgreSQL', category: 'Databases', description: 'Production relational database' },
  { name: 'MongoDB', category: 'Databases', description: 'Document-oriented NoSQL storage' },
  { name: 'MySQL', category: 'Databases', description: 'Relational SQL database' },
  { name: 'SQLite', category: 'Databases', description: 'Embedded relational storage for local services' },
  { name: 'ChromaDB', category: 'Databases', description: 'Vector database for RAG embeddings' },

  // Cloud & DevOps
  { name: 'Microsoft Azure', category: 'Cloud & DevOps', description: 'Cloud infrastructure and managed services' },
  { name: 'Azure Key Vault', category: 'Cloud & DevOps', description: 'Secrets and key management' },
  { name: 'Microsoft Entra ID', category: 'Cloud & DevOps', description: 'Identity and access management' },
  { name: 'Azure DevOps', category: 'Cloud & DevOps', description: 'Boards, pipelines, and release workflows' },
  { name: 'Azure Monitor', category: 'Cloud & DevOps', description: 'Telemetry, logs, and operational monitoring' },
  { name: 'Docker', category: 'Cloud & DevOps', description: 'Containerized multi-service deployments' },
  { name: 'Git', category: 'Cloud & DevOps', description: 'Distributed version control' },
  { name: 'GitHub', category: 'Cloud & DevOps', description: 'Source hosting and CI/CD workflows' },
  { name: 'CI/CD', category: 'Cloud & DevOps', description: 'Automated build, lint, and test pipelines' },
  { name: 'Linux', category: 'Cloud & DevOps', description: 'Server administration and shell environments' },
  { name: 'Blockchain', category: 'Cloud & DevOps', description: 'Node and wallet synchronization monitoring' },

  // Quality Engineering
  { name: 'Pytest', category: 'Quality Engineering', description: 'Automated Python unit and API test suites' },
  { name: 'Automated Testing', category: 'Quality Engineering', description: 'Repeatable functional and integration checks' },
  { name: 'Regression Testing', category: 'Quality Engineering', description: 'Preventing regressions across releases and prompts' },
  { name: 'LLM Evaluation', category: 'Quality Engineering', description: 'Grounding, latency, and output quality verification' },

  // Security
  { name: 'RBAC', category: 'Security', description: 'Role-based access control design and verification' },
  { name: 'Vulnerability Assessment', category: 'Security', description: 'Identifying and documenting application risks' },
  { name: 'Security Testing Support', category: 'Security', description: 'Supporting security validation and findings review' },
];
