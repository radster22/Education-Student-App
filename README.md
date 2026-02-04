# EduConnect - AI-Powered Student App

An AI-powered learning platform with a React + Vite frontend and a Python FastAPI backend. The frontend delivers student/teacher dashboards and a ChatGPT-style course chat UI. The backend provides LLM chat and a small RAG pipeline to ground answers in course notes.

## What This Project Does
- Student experience: course dashboard, progress, practice, and a per-course AI chat.
- Teacher experience: course management, materials, analytics, and AI insights (UI ready).
- AI core: local LLM via Ollama plus a lightweight retrieval layer using FAISS.

## Architecture (High-Level)
- Frontend: React + TypeScript + Vite, Tailwind, Shadcn UI components.
- Backend: FastAPI service that proxies LLM chat and uses a RAG pipeline to pull relevant context from notes.
- RAG pipeline: Loads a `.txt` or `.pdf`, chunks it, embeds with `SentenceTransformer`, indexes with FAISS, and retrieves top matches per query.

## Quick Start (Frontend)
```powershell
npm install
npm run dev
```
The app will be served by Vite (typically on `http://localhost:5173`).

## Quick Start (Python Backend)
The backend lives in `backend/`. It uses FastAPI + Uvicorn and expects Ollama running locally for the LLM.

1. Create and activate a virtual environment:
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

2. Install dependencies:
```powershell
pip install -r requirements.txt
```

3. Start Ollama and pull a model (one-time):
```powershell
ollama serve
ollama pull llama2
```

4. Start the API server:
```powershell
python model.py
```
Or:
```powershell
uvicorn model:app --reload --port 8000
```

The API will be on `http://localhost:8000`.

## How The Python Code Works
**Core files**
- `backend/rag_pipeline.py`
  - Loads notes from `my_notes.txt` (or any `.txt` / `.pdf` you set in `file_path`).
  - Splits text into chunks with overlap.
  - Embeds chunks using `SentenceTransformer("all-MiniLM-L6-v2")`.
  - Builds a FAISS vector index for fast similarity search.
- `backend/model.py`
  - FastAPI app exposing `/chat` and `/` endpoints.
  - Uses `rag_pipeline.py` to retrieve relevant chunks for each query.
  - Sends the prompt plus retrieved context to Ollama (`llama2` by default).
  - Returns the assistant reply to the frontend.
- `backend/future_llm_trainer.py`
  - Scaffold for a future "student/teacher" LLM middleware and training flow.
  - Includes prompt templates, mock in-memory DB, and training pair generation.
  - Not wired into the current frontend yet.

## Configuration Notes
- Ollama URL: `http://127.0.0.1:11434/api/chat` in `backend/model.py`.
- Model name: `llama2` by default.
- RAG data source: change `file_path` in `backend/rag_pipeline.py` to your notes file.
- For OpenAI usage (future path), see `backend/future_llm_trainer.py` and set `OPENAI_API_KEY` via environment variable.

## Planned Integrations (Roadmap)
- Persisted data layer (Supabase/Postgres) for users, courses, and chat history.
- Vector DB for multi-course retrieval (Pinecone/Weaviate/FAISS per course).
- Authentication + role-based access for student/teacher flows.
- File upload pipeline for course materials (PDFs, slides).
- Real-time chat streaming and conversation memory.
- Teacher analytics and student risk signals.
- Model-agnostic provider layer (Ollama + OpenAI + HF).

## Repo Map
- Frontend app: `src/`
- Backend service: `backend/`
- Frontend docs: `src/README.md` and `src/QUICK_START.md`

## Development Tips
- Run frontend and backend in separate terminals.
- If you update `my_notes.txt`, restart the backend to rebuild the FAISS index.
- To switch to a different Ollama model, update `MODEL` in `backend/model.py`.