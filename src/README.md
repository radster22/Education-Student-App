# EduConnect - AI-Powered Learning Platform

An intelligent learning management system with AI-powered assistance for students and teachers.

## Run Locally
- Frontend (Vite):
  ```powershell
  npm install
  npm run dev
  ```
  Open `http://localhost:5173`.
  Note: this project does not define `npm start`. Use `npm run dev`.
- Backend (FastAPI + RAG):
  ```powershell
  cd backend
  python -m venv .venv
  .\.venv\Scripts\Activate.ps1
  pip install -r requirements.txt
  ```
  Start Ollama and pull a model (one-time):
  ```powershell
  ollama serve
  ollama pull llama2
  ```
  Start the API server:
  ```powershell
  python model.py
  ```
  Or:
  ```powershell
  uvicorn model:app --reload --port 8000
  ```
  API will be on `http://localhost:8000`.

## Start From The Terminal (Two Terminals)
1. Terminal A (frontend):
   ```powershell
   cd c:\Repos\Education Student App
   npm install
   npm run dev
   ```
2. Terminal B (backend + Ollama):
   ```powershell
   cd c:\Repos\Education Student App\backend
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   ollama serve
   ```
   In a second backend terminal (or after `ollama serve` is running):
   ```powershell
   ollama pull llama2
   python model.py
   ```

## Features
### For Students
- Course dashboard and progress tracking
- AI chat assistant per course
- Practice tests and assessments
- Smart reminders

### For Teachers
- Course management
- Material upload
- Analytics dashboard
- AI insights for student performance

### AI-Powered
- Query rephrasing and simplification
- Personalized learning paths
- Engagement pattern analysis

## Project Structure
```
educonnect/
├── App.tsx                          # Main entry point
├── src/
│   ├── app/
│   │   ├── landing/page.tsx         # Landing page
│   │   ├── student/
│   │   │   ├── page.tsx             # Student dashboard
│   │   │   └── chat/page.tsx        # Chat interface
│   │   ├── teacher/page.tsx         # Teacher dashboard
│   │   ├── api/                     # API routes (placeholder)
│   │   ├── globals.css              # Global styles
│   │   ├── layout.tsx               # Root layout
│   │   └── App.tsx                  # Main router
│   ├── lib/
│   │   ├── types.ts                 # TypeScript interfaces
│   │   └── context.tsx              # State management
│   └── components/
│       └── ui/                      # Shadcn UI components
└── Documentation files
```

## Quick Start (App Flow)
1. Open the app and choose Student or Teacher portal.
2. For student chat, open a course and start a conversation.
3. For teacher tools, explore the dashboard and materials area.

## Using the Chat Interface
- Toggle the sidebar to switch courses.
- Send messages with Enter.
- AI responses appear in the chat thread.

## Tech Stack
- React, TypeScript, Vite
- Tailwind CSS, Shadcn UI
- React Context

## Documentation
- `src/QUICK_START.md`
- `src/DOCUMENTATION.md`
- `src/PROJECT_STRUCTURE.md`
- `src/MIGRATION_GUIDE.md`
- `src/app/api/README.md`

## Customization
- Add courses in `src/lib/context.tsx`.
- Chat UI styles in `src/app/student/chat/page.tsx`.
- Sidebar width in `src/app/student/chat/page.tsx`.

## Backend Integration
Currently uses mock data. To connect a real backend:
- Supabase: add `src/lib/supabase.ts` and replace context with Supabase queries.
- Custom API: add routes in `src/app/api/` and call your FastAPI endpoints.

## AI/LLM Integration
Replace simulated responses with your LLM API call in the chat page. The backend already exposes `/chat` for RAG + LLM.

## Roadmap
- Backend auth and database
- Vector DB per course
- File upload for materials
- Streaming chat responses
- Teacher analytics and risk signals

## Contributing
Prototype/demo app. Extend by adding pages in `src/app/`, components in `src/components/`, and API routes in `src/app/api/`.

## License
See `src/Attributions.md` for licensing information.

## Support
Check `src/DOCUMENTATION.md` and `src/QUICK_START.md` for help.
