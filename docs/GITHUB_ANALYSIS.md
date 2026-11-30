# Phase 3 — GitHub Repository Analysis (`debmodak`)

Verified against `https://api.github.com/users/debmodak/repos` (18 public repositories).

## 1. Primary Featured Projects

### 1.1 MedAI Vision Assistant (`medical-document-review`)
- **URL:** `https://github.com/debmodak/medical-document-review`
- **Classification:** Original full-stack application (`fork: false`, primary language: Python)
- **Verified Stack:**
  - **Backend:** FastAPI, SQLAlchemy, Alembic, SQLite, Pydantic, PyMuPDF, OpenCV, Pillow, Ollama (MedGemma Local), Pytest
  - **Frontend:** Next.js, React, TypeScript, Tailwind CSS, TanStack React Query, Axios, Zustand, React Hook Form, Zod
  - **DevOps/Docs:** Docker (`docker-compose.yml`, `Dockerfile`), `docs/`, `diagrams/`
- **Verified Features:**
  - Upload medical prescriptions (image, text, multi-page PDF), X-ray images, X-ray image-only multi-page PDFs, and X-ray report text/PDFs
  - Preprocessing and MedGemma local inference via Ollama
  - Structured JSON extraction with parser validation and run metadata tracking
  - Human-in-the-loop review workflow (approve, edit, reject, request changes)
  - JSON and CSV export
- **Notes:** Present strictly as a medical document analysis and human-review application, not a clinically validated diagnostic system.

### 1.2 AI Knowledge Assistant (`ai-knowledge-assistant`)
- **URL:** `https://github.com/debmodak/ai-knowledge-assistant`
- **Classification:** Original full-stack application (`fork: false`, primary language: Python)
- **Verified Stack:**
  - **Backend:** FastAPI, LangChain (`langchain-core`, `langchain-text-splitters`), ChromaDB, Ollama, Pydantic, Uvicorn
  - **Frontend:** Next.js, React, Tailwind CSS
- **Verified Features:**
  - Multi-format document ingestion (PDF, DOCX, CSV, TXT, Markdown)
  - Automatic chunking, embedding generation, and vector search via ChromaDB
  - Local LLM inference via Ollama for RAG-based question answering with citations
  - Multi-turn conversation using Chat IDs and chat history
  - Query grounding score and response latency tracking
  - Export features (PDF, DOCX, Excel)

## 2. Research Repository

### 2.1 Advanced Gas Sensor Design (`Advanced-Gas-Sensor-Design-A-Machine-Learning-Perspective-on-Photonic-Crystals`)
- **URL:** `https://github.com/debmodak/Advanced-Gas-Sensor-Design-A-Machine-Learning-Perspective-on-Photonic-Crystals`
- **Classification:** Academic / IEEE Research Repository (`fork: false`, Jupyter Notebook)
- **Verified Contents:** Jupyter notebooks implementing ANN, Random Forest, and SVM classifiers alongside density prediction models and datasets for photonic crystal gas sensor design (IEEE EDKCON 2024).

## 3. Additional Original Software Projects

| Repository | Classification | Verified Stack | Summary |
| :--- | :--- | :--- | :--- |
| `mini-design-canvas` | Original Full-Stack App (`fork: false`) | Next.js 14, React, Konva (`react-konva`), Express.js, MongoDB, Mongoose, JWT, bcrypt | Graphic design canvas editor with auth, shapes (rectangle, circle, text), transform handles, undo/redo, and PNG export. |
| `Airline-Management-System-Java-SQL` | Original Desktop/Academic App (`fork: false`) | Java Swing, MySQL (`mysql-connector-java`), JCalendar | Desktop airline reservation and booking system supporting flight booking, customer records, and journey management. |
| `Edu_Hub_Project` | Original Frontend Project (`fork: false`) | HTML, CSS, JavaScript | Responsive educational platform frontend demonstrating structured HTML, modern CSS, and interactive JS. |

## 4. Learning Exercises & Forked Repositories (Excluded from Primary Production Showcase)
- `E-CommerceWeb-React-JS`: Learning exercise following a React e-commerce tutorial series.
- `complete-spotify-project`: Learning/clone project.
- `backend-weather-app`, `medgemma-prescription-review`, `prescription-ocr-llm-review`, `css-course`, `JSCourse`: Forked repositories (`fork: true`); not presented as independently built production apps.
