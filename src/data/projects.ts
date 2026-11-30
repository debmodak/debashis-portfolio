import type { ProjectCaseStudy, ProjectCategory } from '../types/portfolio';

export const projectCategories: ProjectCategory[] = [
  'All',
  'Generative AI',
  'Full Stack',
  'Backend',
  'Java',
  'Web Development',
  'Research',
];

export const projectsData: ProjectCaseStudy[] = [
  {
    slug: 'medai-vision-assistant',
    title: 'MedAI Vision Assistant (MedGemma)',
    shortTitle: 'MedAI Vision Assistant',
    tagline: 'Multimodal medical document extraction & human-in-the-loop review system',
    category: 'Generative AI',
    sectionGroup: 'featured',
    classification: 'Featured AI Application',
    accentColor: '#0d9488',
    summary:
      'A full-stack multimodal medical document analysis application built with MedGemma (via local Ollama), FastAPI, and Next.js/TypeScript, supporting prescriptions, lab reports, X-rays, and multi-page PDFs with structured extraction and human-in-the-loop review.',
    problemStatement:
      'Medical prescriptions, laboratory reports, and X-ray documents arrive in heterogeneous formats (scanned images, text, and multi-page PDFs), making manual transcription slow and error-prone without structured validation and reviewer oversight.',
    solution:
      'Built a modular FastAPI + Next.js pipeline that preprocesses uploaded medical documents (using PyMuPDF, OpenCV, and Pillow), runs local MedGemma inference via Ollama, validates structured JSON outputs with Pydantic, tracks run metadata in SQLite via SQLAlchemy/Alembic, and provides a human-in-the-loop review UI to approve, edit, reject, or export records as JSON or CSV.',
    architectureSteps: [
      { label: 'Document Upload', detail: 'Prescriptions, lab reports, X-rays, and multi-page PDFs via Next.js UI' },
      { label: 'Preprocessing', detail: 'Validation and image/PDF normalization with PyMuPDF, OpenCV, and Pillow' },
      { label: 'MedGemma Inference', detail: 'Local Ollama MedGemma multimodal prompt and image/text payload' },
      { label: 'Structured Parsing', detail: 'Schema-validated JSON extraction and SQLite run metadata persistence' },
      { label: 'Human Review', detail: 'Reviewer workflow to approve, edit, reject, or request changes' },
      { label: 'JSON / CSV Export', detail: 'Downloadable verified records for downstream workflows' },
    ],
    techStack: [
      'Python',
      'FastAPI',
      'MedGemma',
      'Ollama',
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'SQLAlchemy',
      'Alembic',
      'SQLite',
      'Pydantic',
      'PyMuPDF',
      'OpenCV',
      'Pytest',
      'Docker',
    ],
    keyFeatures: [
      'Supports prescription images, text, X-ray images, and multi-page PDFs',
      'Structured information extraction with parser validation',
      'Run metadata tracking stored via SQLAlchemy & Alembic migrations',
      'Human-in-the-loop approval, edit, rejection, and change-request workflow',
      'JSON and CSV export of reviewed records',
      'Containerized setup with Docker Compose and backend Pytest suite',
    ],
    verifiedNotes: [
      'Designed as a medical document analysis and human-review application; not a clinically validated diagnostic system.',
      'Uses local MedGemma inference via Ollama for privacy-preserving document processing.',
    ],
    githubUrl: 'https://github.com/debmodak/medical-document-review',
  },
  {
    slug: 'ai-knowledge-assistant',
    title: 'AI Knowledge Assistant (RAG)',
    shortTitle: 'AI Knowledge Assistant',
    tagline: 'Local-LLM Retrieval-Augmented Generation with citations & grounding metrics',
    category: 'Generative AI',
    sectionGroup: 'featured',
    classification: 'Featured AI Application',
    accentColor: '#0f766e',
    summary:
      'A local-LLM Retrieval-Augmented Generation (RAG) assistant built with FastAPI, LangChain, Ollama, ChromaDB, and Next.js, supporting multi-format document ingestion, semantic search, citation-based answers, grounding/latency metrics, and multi-format exports.',
    problemStatement:
      'Teams working with internal PDFs, DOCX files, CSVs, and Markdown documentation need accurate, source-grounded answers without sending sensitive documents to external cloud LLM APIs.',
    solution:
      'Engineered a local RAG pipeline using FastAPI and LangChain for document parsing and text splitting, ChromaDB for vector indexing and semantic retrieval, and Ollama for local LLM inference. Added persistent multi-turn Chat IDs, query grounding and response latency metrics, and PDF, DOCX, and Excel exports.',
    architectureSteps: [
      { label: 'Document Upload', detail: 'Multi-format ingestion for PDF, DOCX, CSV, TXT, and Markdown' },
      { label: 'Parsing & Chunking', detail: 'Text extraction and splitting via LangChain text splitters' },
      { label: 'Embeddings & ChromaDB', detail: 'Vector indexing and similarity search in ChromaDB' },
      { label: 'Semantic Retrieval', detail: 'Context-aware chunk selection for user queries' },
      { label: 'Local LLM (Ollama)', detail: 'Context-grounded answer generation with source citations' },
      { label: 'Metrics & Export', detail: 'Grounding score, latency tracking, and PDF/DOCX/Excel export' },
    ],
    techStack: [
      'Python',
      'FastAPI',
      'LangChain',
      'Ollama',
      'ChromaDB',
      'Next.js',
      'React',
      'Tailwind CSS',
      'Pydantic',
      'Uvicorn',
    ],
    keyFeatures: [
      'Multi-format document ingestion (PDF, DOCX, CSV, TXT, Markdown)',
      'Automatic chunking, embedding generation, and ChromaDB vector search',
      'Local LLM inference via Ollama with citation-backed answers',
      'Persistent multi-turn conversation using Chat IDs and chat history',
      'Query grounding score and response latency tracking',
      'Export conversations and answers to PDF, DOCX, and Excel',
    ],
    verifiedNotes: [
      'Runs local LLM inference via Ollama and local vector storage via ChromaDB.',
      'Tracks grounding and latency metrics per query without fabricating benchmark numbers.',
    ],
    githubUrl: 'https://github.com/debmodak/ai-knowledge-assistant',
  },
  {
    slug: 'mini-design-canvas',
    title: 'Mini Design Canvas',
    shortTitle: 'Mini Design Canvas',
    tagline: 'Full-stack Konva graphic design editor with JWT auth & MongoDB persistence',
    category: 'Full Stack',
    sectionGroup: 'additional',
    classification: 'Full-Stack Application',
    accentColor: '#d97706',
    summary:
      'A full-stack graphic design canvas application built with Next.js, React Konva, Express.js, and MongoDB, supporting user authentication, shape manipulation, transform handles, undo/redo history, and PNG export.',
    problemStatement:
      'Browser-based design tools require responsive canvas transforms, normalized scaling, layer management, and user-scoped persistence across sessions.',
    solution:
      'Built an interactive React Konva editor paired with an Express.js + MongoDB REST API secured by JWT and bcrypt. Supports rectangles, circles, and text elements with an 8-handle Konva Transformer, scale normalization, properties panel, undo/redo history, and PNG export.',
    architectureSteps: [
      { label: 'Auth & Session', detail: 'JWT + bcrypt registration/login with guest exploration mode' },
      { label: 'Dashboard', detail: 'Create, inspect, and delete user-scoped design canvases' },
      { label: 'Konva Canvas', detail: 'Stage, Layer, and custom Rectangle/Circle/Text renderers' },
      { label: 'Transform & History', detail: 'Scale normalization, layer reordering, and undo/redo stack' },
      { label: 'REST Persistence', detail: 'Express.js + Mongoose CRUD APIs and PNG export' },
    ],
    techStack: [
      'Next.js',
      'React',
      'Konva',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'bcrypt',
      'Lucide React',
    ],
    keyFeatures: [
      'JWT and bcrypt authentication with user-scoped canvas persistence',
      'Interactive Konva canvas supporting Rectangles, Circles, and Text',
      '8-anchor Transformer with automatic scale normalization',
      'Real-time properties panel, layer reordering, undo/redo, and PNG export',
    ],
    verifiedNotes: [
      'Original full-stack technical assignment repository (`fork: false`).',
    ],
    githubUrl: 'https://github.com/debmodak/mini-design-canvas',
  },
  {
    slug: 'airline-management-system',
    title: 'Airline Management System',
    shortTitle: 'Airline Management System',
    tagline: 'Desktop airline reservation and booking system in Java Swing & MySQL',
    category: 'Java',
    sectionGroup: 'additional',
    classification: 'Academic / Desktop Application',
    accentColor: '#14213d',
    summary:
      'A desktop-based airline reservation and booking system built with Java Swing and MySQL, supporting flight booking, customer record management, and journey details.',
    problemStatement:
      'Managing flight schedules, passenger records, and ticket reservations requires structured relational storage and reliable desktop form workflows.',
    solution:
      'Implemented a Java Swing desktop application connected to MySQL via JDBC (`mysql-connector-java`) with JCalendar date selection and `rs2xml` tabular data views.',
    architectureSteps: [
      { label: 'Java Swing UI', detail: 'Desktop forms for booking, passenger details, and journey lookup' },
      { label: 'JDBC Layer', detail: 'Database connectivity via mysql-connector-java' },
      { label: 'MySQL Schema', detail: 'Relational tables for flights, customers, and reservations' },
    ],
    techStack: ['Java', 'Java Swing', 'MySQL', 'JDBC', 'SQL'],
    keyFeatures: [
      'Flight reservation and booking workflows',
      'Customer record creation and lookup',
      'Journey detail management backed by MySQL',
    ],
    verifiedNotes: [
      'Original Java + MySQL desktop application repository (`fork: false`).',
    ],
    githubUrl: 'https://github.com/debmodak/Airline-Management-System-Java-SQL',
  },
  {
    slug: 'edu-hub-project',
    title: 'Edu Hub Frontend Platform',
    shortTitle: 'Edu Hub',
    tagline: 'Responsive multi-page educational website built with semantic HTML, CSS & JS',
    category: 'Web Development',
    sectionGroup: 'additional',
    classification: 'Frontend Project',
    accentColor: '#0f766e',
    summary:
      'A responsive frontend web project designed to provide an educational platform interface using structured HTML, modern CSS styling, and interactive JavaScript.',
    problemStatement:
      'Presenting course information and educational resources clearly across desktop and mobile viewports using core web fundamentals.',
    solution:
      'Built a clean multi-section responsive layout with semantic HTML5, Flexbox/Grid CSS, and vanilla JavaScript interactivity.',
    architectureSteps: [
      { label: 'Semantic HTML', detail: 'Accessible page structure and navigation' },
      { label: 'Modern CSS', detail: 'Responsive grid, flexbox, and visual hierarchy' },
      { label: 'JavaScript', detail: 'Interactive UI behaviors' },
    ],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    keyFeatures: [
      'Responsive multi-device layout',
      'Clean educational course presentation',
      'Core HTML/CSS/JS fundamentals',
    ],
    verifiedNotes: [
      'Original frontend web project (`fork: false`).',
    ],
    githubUrl: 'https://github.com/debmodak/Edu_Hub_Project',
  },
  {
    slug: 'photonic-crystal-gas-sensor',
    title: 'Advanced Gas Sensor Design (IEEE EDKCON 2024)',
    shortTitle: 'Photonic Crystal Gas Sensor ML',
    tagline: 'Machine learning classification & density prediction on photonic crystals',
    category: 'Research',
    sectionGroup: 'research',
    classification: 'IEEE Research',
    accentColor: '#14213d',
    summary:
      'IEEE EDKCON 2024 research exploring the integration of photonic crystal technology with machine learning models (ANN, Random Forest, SVM) to improve gas detection and density prediction.',
    problemStatement:
      'Optical gas sensing with photonic crystals generates complex spectral/structural responses where accurate gas classification and density estimation benefit from data-driven ML modeling.',
    solution:
      'Evaluated Artificial Neural Networks (ANN), Random Forest, and Support Vector Machine (SVM) classifiers alongside density prediction models in Jupyter Notebooks on photonic crystal gas sensor datasets.',
    architectureSteps: [
      { label: 'Sensor Dataset', detail: 'Photonic crystal gas sensor measurements and density records' },
      { label: 'ML Training', detail: 'ANN, Random Forest, and SVM classification notebooks' },
      { label: 'Density Prediction', detail: 'Trained regression/density prediction models' },
    ],
    techStack: ['Python', 'Jupyter Notebook', 'ANN', 'Random Forest', 'SVM', 'Machine Learning'],
    keyFeatures: [
      'Published at IEEE EDKCON 2024',
      'Comparative ML classification using ANN, Random Forest, and SVM',
      'Gas density prediction models and reproducible Jupyter notebooks',
    ],
    verifiedNotes: [
      'Academic research publication indexed on Semantic Scholar; repository contains the supporting ML notebooks and datasets.',
    ],
    githubUrl:
      'https://github.com/debmodak/Advanced-Gas-Sensor-Design-A-Machine-Learning-Perspective-on-Photonic-Crystals',
  },
];
