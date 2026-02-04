# EduConnect - Architecture Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        EduConnect Platform                       │
└─────────────────────────────────────────────────────────────────┘
                               │
       ┌───────────────────────┴─────────────────────────┐
       │                                                 │
┌───────────────┐                               ┌────────────────┐
│ Student Portal│                               │ Teacher Portal │
└───────────────┘                               └────────────────┘
       │                                                 │
       │                                                 │
       ▼                                                 ▼
┌───────────────────┐                         ┌─────────────────────┐
│ Student Dashboard │                         │ Teacher Dashboard   │
│ - Join Courses    │                         │ - Create Courses    │
│ - Subject Chats   │◄────────────┐           │ - Upload Materials  │
│ - Practice Tests  │             │           │ - Define Schedules  │
│ - Weekly Reminders│             │           │ - Monitor Students  │
└───────────────────┘             │           └─────────────────────┘
       │                          │                     │
       │ Click "Continue Learning"│                     │
       ▼                          │                     ▼
┌───────────────────────────────────┐         ┌─────────────────────┐
│   💬 Chat Interface (NEW!)        │         │  Analytics Dashboard│
│   ┌─────────┬──────────────────┐  │         │  - Engagement       │
│   │ Course  │  AI Assistant    │  │         │  - Performance      │
│   │ List    │  Conversation    │  │         │  - Recommendations  │
│   │ Sidebar │  Thread          │  │         └─────────────────────┘
│   │         │                  │  │
│   │ Course A│  🤖 AI Message   │  │
│   │ Course B│  👤 User Message │  │
│   │ Course C│  🤖 AI Response  │  │
│   │         │                  │  │
│   └─────────┴──────────────────┘  │
│   [Message Input] [Send →]        │
└───────────────────────────────────┘
       │                          │
       │                          └──────────────┐
       ▼                                         ▼
┌───────────────────────────────────────────────────────────────┐
│                    LLM Middleware (Core)                      │
│---------------------------------------------------------------│
│ - Subject-Specific Fine-Tuning (teacher uploads)              │
│ - Student Query Rephrasing / Simplification                   │
│ - Practice Session Generation (MCQ / QA / Explanations)       │
│ - Engagement Analysis (patterns, backlog detection)           │
│ - Teacher Context Analyzer (style, tone, preferences)         │
└───────────────────────────────────────────────────────────────┘
                               │
                               ▼
                 ┌─────────────────────────────┐
                 │ Notification System          │
                 │ - Email reminders            │
                 │ - Backlog alerts             │
                 │ - Weekly study updates       │
                 └─────────────────────────────┘
                               │
                               ▼
                 ┌─────────────────────────────┐
                 │ Database (Supabase)          │
                 │ - Users (students/teachers) │
                 │ - Courses/Subjects          │
                 │ - Study Materials           │
                 │ - Student Progress          │
                 │ - Chat History              │
                 │ - Schedules & Backlogs      │
                 └─────────────────────────────┘
```

## Application Flow Diagram

```
┌──────────┐
│ Landing  │
│   Page   │
└─────┬────┘
      │
      ├────► Student Login ──┬──► Student Dashboard
      │                      │
      │                      ├──► Overview Tab
      │                      │
      │                      ├──► My Courses Tab
      │                      │         │
      │                      │         └──► Click "Continue Learning"
      │                      │                      │
      │                      │                      ▼
      │                      │              ┌───────────────┐
      │                      │              │ Chat Interface│
      │                      │              │               │
      │                      │              │ ┌───────────┐ │
      │                      │              │ │ Sidebar   │ │
      │                      │              │ │ - Course A│ │
      │                      │              │ │ - Course B│ │
      │                      │              │ │ - Course C│ │
      │                      │              │ └───────────┘ │
      │                      │              │               │
      │                      │              │ AI Chat Area  │
      │                      │              │ Message Input │
      │                      │              └───────────────┘
      │                      │                      │
      │                      │                      │ Back
      │                      │                      ▼
      │                      ├──► Practice Tests Tab
      │                      │
      │                      └──► Subject Chats Tab
      │
      └────► Teacher Login ──┬──► Teacher Dashboard
                             │
                             ├──► Overview Tab
                             │
                             ├──► Manage Courses Tab
                             │
                             ├──► Materials Tab
                             │
                             └──► Analytics Tab
```

## File Structure Architecture

```
educonnect/
│
├── 🎯 Entry Point
│   └── App.tsx ──────────────► Exports src/app/App.tsx
│
├── 📂 Source Code (src/)
│   │
│   ├── 📂 Application (app/)
│   │   │
│   │   ├── 🏗️ Core
│   │   │   ├── App.tsx ──────► Main router
│   │   │   ├── layout.tsx ───► Root layout
│   │   │   └── globals.css ──► Global styles
│   │   │
│   │   ├── 📄 Pages
│   │   │   ├── landing/
│   │   │   │   └── page.tsx ──► Landing page
│   │   │   │
│   │   │   ├── student/
│   │   │   │   ├── page.tsx ──► Student dashboard
│   │   │   │   └── chat/
│   │   │   │       └── page.tsx ► Chat interface ⭐
│   │   │   │
│   │   │   └── teacher/
│   │   │       └── page.tsx ──► Teacher dashboard
│   │   │
│   │   └── 🔌 API (api/)
│   │       └── README.md ────► Integration guide
│   │
│   ├── 📚 Library (lib/)
│   │   ├── types.ts ─────────► TypeScript interfaces
│   │   └── context.tsx ──────► State management
│   │
│   └── 🧩 Components (components/)
│       ├── figma/
│       │   └── ImageWithFallback.tsx
│       └── ui/
│           └── [40+ Shadcn components]
│
└── 📖 Documentation
    ├── README.md
    ├── DOCUMENTATION.md
    ├── QUICK_START.md
    ├── PROJECT_STRUCTURE.md
    ├── MIGRATION_GUIDE.md
    └── ARCHITECTURE.md (this file)
```

## Component Hierarchy

```
<App>
  └── <AppProvider> ──────────────────┐ Global State Context
      └── <RootLayout>                │
          └── <AppRouter> ───────────┐│
              │                       ││
              ├── <LandingPage>       ││
              │   ├── <Card>          ││
              │   ├── <Button>        ││
              │   └── <Badge>         ││
              │                       ││
              ├── <StudentPage>       ││
              │   ├── <Tabs>          ││
              │   │   ├── Overview    ││
              │   │   ├── Courses ────┼┼─► Click "Continue Learning"
              │   │   ├── Practice    ││         │
              │   │   └── Chat        ││         ▼
              │   ├── <Card>          ││   <ChatPage>
              │   ├── <Progress>      ││   ├── Sidebar
              │   └── <Button>        ││   │   └── Course List
              │                       ││   ├── Chat Area
              ├── <ChatPage> ◄────────┘│   │   ├── Messages
              │   ├── <ScrollArea>     │   │   └── Timestamps
              │   ├── <Avatar>         │   └── Input
              │   ├── <Input>          │       └── <Button>
              │   └── <Button>         │
              │                        │
              └── <TeacherPage>        │
                  ├── <Tabs>           │
                  ├── <Card>           │
                  ├── <Textarea>       │
                  └── <Button>         │
                                       │
                  All components ──────┘
                  can access state
                  via useApp() hook
```

## State Management Flow

```
┌─────────────────────────────────────────────────┐
│           AppProvider (Context)                 │
│                                                 │
│  State:                                         │
│  ├── currentUser                                │
│  ├── currentView                                │
│  ├── courses []                                 │
│  ├── practiceTests []                           │
│  ├── messages []                                │
│  └── selectedCourse                             │
│                                                 │
│  Setters:                                       │
│  ├── setCurrentUser()                           │
│  ├── setCurrentView()                           │
│  ├── setCourses()                               │
│  ├── setPracticeTests()                         │
│  ├── setMessages()                              │
│  └── setSelectedCourse()                        │
└─────────────────────────────────────────────────┘
                     │
         ┌───────────┼───────────┐
         ▼           ▼           ▼
    Landing      Student     Teacher
     Page         Page        Page
         │           │           │
         │           └─► Chat ◄──┘
         │               Page
         │                │
         └────► All use useApp() hook
                     │
                     ▼
              Access state/setters
              without prop drilling
```

## Data Flow for Chat Feature

```
User clicks "Continue Learning" on Course Card
         │
         ▼
handleContinueLearning(courseId)
         │
         ├──► Find course in courses array
         │
         ├──► setSelectedCourse(course)
         │
         └──► setCurrentView('chat')
                     │
                     ▼
            AppRouter detects view change
                     │
                     ▼
            Renders <ChatPage />
                     │
                     ▼
         ChatPage uses selectedCourse from context
                     │
         ┌───────────┴───────────┐
         ▼                       ▼
    Display sidebar         Initialize chat
    with course list        with AI greeting
         │                       │
         ▼                       ▼
    User can switch         User sends message
    to other courses            │
         │                      ▼
         └────────────► Update chatMessages state
                               │
                               ▼
                        Simulate AI response
                               │
                               ▼
                        Append to chatMessages
                               │
                               ▼
                        Auto-scroll to bottom
```

## Technology Stack

```
┌─────────────────────────────────────────────┐
│              Frontend Layer                 │
├─────────────────────────────────────────────┤
│ React 18        - UI Framework              │
│ TypeScript      - Type Safety               │
│ Tailwind v4     - Styling                   │
│ Shadcn UI       - Component Library         │
│ Lucide Icons    - Icons                     │
│ Sonner          - Notifications             │
└─────────────────────────────────────────────┘
                     │
┌─────────────────────────────────────────────┐
│            State Management                 │
├─────────────────────────────────────────────┤
│ React Context   - Global State              │
│ React Hooks     - Local State               │
└─────────────────────────────────────────────┘
                     │
┌─────────────────────────────────────────────┐
│          Backend (To Be Added)              │
├─────────────────────────────────────────────┤
│ Supabase        - Database & Auth (Planned) │
│ Edge Functions  - API Routes (Planned)      │
│ Storage         - File Uploads (Planned)    │
│ Realtime        - Live Chat (Planned)       │
└─────────────────────────────────────────────┘
                     │
┌─────────────────────────────────────────────┐
│            AI/LLM Layer                     │
├─────────────────────────────────────────────┤
│ LLM Middleware  - AI Processing (Planned)   │
│ Fine-tuning     - Custom Models (Planned)   │
│ Vector DB       - Semantic Search (Planned) │
└─────────────────────────────────────────────┘
```

## Request/Response Flow (Future with Backend)

```
Client                 Frontend              Backend              LLM
  │                      │                     │                   │
  │ Click Send           │                     │                   │
  ├──────────────────────►                     │                   │
  │                      │ POST /api/chat      │                   │
  │                      ├────────────────────►│                   │
  │                      │                     │ Process query     │
  │                      │                     ├──────────────────►│
  │                      │                     │                   │
  │                      │                     │◄──────────────────┤
  │                      │                     │ AI response       │
  │                      │◄────────────────────┤                   │
  │                      │ Response JSON       │                   │
  │◄──────────────────────                     │                   │
  │ Display message      │                     │                   │
  │                      │                     │                   │
```

## Security Architecture (Future)

```
┌────────────────────────────────────────────────┐
│                   Frontend                     │
│  - Environment variables for API keys          │
│  - Client-side validation                      │
│  - Secure token storage                        │
└────────────────┬───────────────────────────────┘
                 │
                 ▼
┌────────────────────────────────────────────────┐
│                 API Gateway                     │
│  - Authentication middleware                   │
│  - Rate limiting                               │
│  - CORS configuration                          │
└────────────────┬───────────────────────────────┘
                 │
                 ▼
┌────────────────────────────────────────────────┐
│               Backend Services                  │
│  - Row Level Security (Supabase)               │
│  - API key validation                          │
│  - User session management                     │
└────────────────┬───────────────────────────────┘
                 │
                 ▼
┌────────────────────────────────────────────────┐
│                  Database                       │
│  - Encrypted at rest                           │
│  - Secure connections                          │
│  - Backup and recovery                         │
└────────────────────────────────────────────────┘
```

## Deployment Architecture (Recommended)

```
┌───────────────────────────────────────────────┐
│              CDN/Edge Network                 │
│         (Vercel/Netlify/Cloudflare)           │
│  - Global distribution                        │
│  - Automatic HTTPS                            │
│  - Static asset caching                       │
└───────────────────┬───────────────────────────┘
                    │
                    ▼
┌───────────────────────────────────────────────┐
│              Frontend Hosting                 │
│                (Vercel)                       │
│  - React application                          │
│  - Automatic deployments                      │
│  - Preview environments                       │
└───────────────────┬───────────────────────────┘
                    │
                    ├──────────────┬─────────────┐
                    ▼              ▼             ▼
        ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
        │   Supabase   │  │ LLM Provider │  │ Email Service│
        │   Database   │  │  (OpenAI/    │  │  (SendGrid/  │
        │   Storage    │  │  Anthropic)  │  │   Resend)    │
        │   Auth       │  │              │  │              │
        │   Realtime   │  │              │  │              │
        └──────────────┘  └──────────────┘  └──────────────┘
```

## Scalability Considerations

```
Current (MVP)           Future (Scale)
─────────────          ───────────────
Single context    ──►  Redux/Zustand
Mock data         ──►  Real database
In-memory chat    ──►  Persistent storage
Client-only       ──►  Server-side rendering
No caching        ──►  Redis cache layer
Simulated AI      ──►  Production LLM
No analytics      ──►  Analytics pipeline
```

## Module Dependencies

```
src/app/App.tsx
  │
  ├─► src/lib/context.tsx
  │     ├─► src/lib/types.ts
  │     └─► React.createContext
  │
  ├─► src/app/layout.tsx
  │     └─► src/components/ui/sonner.tsx
  │
  └─► Page Components
        ├─► src/app/landing/page.tsx
        │     ├─► src/lib/context.tsx (useApp)
        │     └─► src/components/ui/*
        │
        ├─► src/app/student/page.tsx
        │     ├─► src/lib/context.tsx (useApp)
        │     └─► src/components/ui/*
        │
        ├─► src/app/student/chat/page.tsx
        │     ├─► src/lib/context.tsx (useApp)
        │     ├─► src/lib/types.ts
        │     └─► src/components/ui/*
        │
        └─► src/app/teacher/page.tsx
              ├─► src/lib/context.tsx (useApp)
              └─► src/components/ui/*
```

---

**This architecture is designed to be:**
- 📦 **Modular** - Easy to modify individual pieces
- 🔄 **Scalable** - Ready to grow with your needs
- 🛡️ **Secure** - Prepared for production security
- 🚀 **Performant** - Optimized for speed
- 🧪 **Testable** - Clear separation of concerns

For implementation details, see the other documentation files.
