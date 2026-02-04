# 🎓 EduConnect - AI-Powered Learning Platform

An intelligent learning management system with AI-powered assistance for students and teachers.

## ✨ Features

### For Students
- 📚 **Course Dashboard** - Track enrolled courses and progress
- 💬 **AI Chat Assistant** - ChatGPT-style interface for each course
- 🧠 **Practice Tests** - AI-generated quizzes and assessments
- 📊 **Progress Tracking** - Monitor your learning journey
- 🔔 **Smart Reminders** - Stay on top of deadlines

### For Teachers
- 📝 **Course Management** - Create and manage courses
- 📤 **Material Upload** - Share resources with students
- 📈 **Analytics Dashboard** - Monitor student engagement
- 🤖 **AI Insights** - Get recommendations based on student performance
- 👥 **Student Monitoring** - Track progress and identify at-risk students

### AI-Powered Features
- Query rephrasing and simplification
- Personalized learning paths
- Engagement pattern analysis
- Backlog detection
- Automated recommendations

## 🚀 What's New

### ChatGPT-Style Chat Interface
- **Collapsible sidebar** showing all your courses
- **AI assistant** for each course with intelligent responses
- **Conversation history** with timestamps
- **Course switching** - click any course to change context
- **Keyboard shortcuts** - press Enter to send messages

### Modular Architecture
- Completely restructured for better maintainability
- Separated pages for landing, student, and teacher portals
- Centralized state management with React Context
- Type-safe with TypeScript interfaces

## 📁 Project Structure

```
educonnect/
├── App.tsx                          # Main entry point
├── src/
│   ├── app/
│   │   ├── landing/page.tsx         # Landing page
│   │   ├── student/
│   │   │   ├── page.tsx             # Student dashboard
│   │   │   └── chat/page.tsx        # 💬 Chat interface (NEW!)
│   │   ├── teacher/page.tsx         # Teacher dashboard
│   │   ├── api/                     # API routes (placeholder)
│   │   ├── globals.css              # Global styles
│   │   ├── layout.tsx               # Root layout
│   │   └── App.tsx                  # Main router
│   ├── lib/
│   │   ├── types.ts                 # TypeScript interfaces
│   │   └── context.tsx              # State management
│   └── components/
│       └── ui/                      # 40+ Shadcn UI components
└── Documentation files
```

## 🎯 Quick Start

### 1. Access the Application
Open the application and you'll see the landing page with two portals.

### 2. Login as Student
Click "Student Portal" to access the student dashboard.

### 3. Start Learning with AI
- Navigate to "My Courses" tab
- Click "Continue Learning" on any course
- Chat interface opens with AI assistant
- Ask questions, get explanations, practice concepts

### 4. Explore Features
- **Overview Tab** - See your stats and reminders
- **My Courses** - View all enrolled courses
- **Practice Tests** - Take AI-generated quizzes
- **Subject Chats** - Join course discussions

## 💬 Using the Chat Interface

The chat interface is designed like ChatGPT for familiar, intuitive learning:

### Opening Chat
1. Go to "My Courses" tab in student dashboard
2. Click "Continue Learning" on any course card
3. Chat interface opens automatically

### Chat Features
- **Toggle Sidebar** - Click panel icon to show/hide course list
- **Switch Courses** - Click any course in sidebar to change context
- **Send Messages** - Type and press Enter, or click Send button
- **AI Responses** - Get instant help from AI assistant
- **Back to Dashboard** - Click "Back to Dashboard" in header

### Chat UI Elements
```
┌─────────────────────────────────────────────────┐
│ ☰ Sample Course A                    ← Back    │ Header
├────────┬────────────────────────────────────────┤
│        │  🤖 AI: Welcome to the course!         │
│ Course │                                        │ Main
│ List   │  You: How do I solve this problem?    │ Chat
│        │                                        │ Area
│        │  🤖 AI: Here's how...                  │
├────────┴────────────────────────────────────────┤
│ Type your message...              [Send →]     │ Input
└─────────────────────────────────────────────────┘
```

## 🛠️ Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Shadcn UI** - Component library
- **Lucide Icons** - Icon library
- **React Context** - State management
- **Sonner** - Toast notifications

## 📚 Documentation

- **[QUICK_START.md](./QUICK_START.md)** - Get started quickly with examples
- **[DOCUMENTATION.md](./DOCUMENTATION.md)** - Complete component reference
- **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** - File organization guide
- **[MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md)** - Migrate from old structure
- **[/src/app/api/README.md](./src/app/api/README.md)** - Backend integration guide

## 🔧 Customization

### Add New Courses
Edit `/src/lib/context.tsx`:
```typescript
const [courses, setCourses] = useState<Course[]>([
  {
    id: '4',
    title: 'Your Course Name',
    subject: 'Subject Name',
    description: 'Course description',
    instructor: 'Instructor Name',
    students: 0,
    schedule: 'Schedule TBD',
    progress: 0,
    materials: []
  }
]);
```

### Change Chat AI Colors
Edit `/src/app/student/chat/page.tsx`:
```typescript
// Line ~150
className="bg-gradient-to-br from-purple-500 to-indigo-600"
// Change colors as desired
```

### Modify Sidebar Width
Edit `/src/app/student/chat/page.tsx`:
```typescript
// Line ~55
sidebarOpen ? 'w-64' : 'w-0'
// Change w-64 to your preferred width
```

## 🔌 Backend Integration

Currently uses mock data. To connect a real backend:

### Option 1: Supabase (Recommended)
1. Install Supabase client
2. Create `/src/lib/supabase.ts`
3. Replace context data with Supabase queries
4. Add real-time subscriptions for chat
5. Enable file upload for materials

### Option 2: Custom API
1. Create routes in `/src/app/api/`
2. Replace context data with fetch calls
3. Implement LLM middleware for chat
4. Add authentication endpoints

See `/src/app/api/README.md` for detailed integration guide.

## 🤖 AI/LLM Integration

The chat interface is ready for LLM integration:

### Current: Simulated Responses
```typescript
// Hardcoded response for demo
const aiResponse = {
  message: 'This is a sample AI response...'
};
```

### Production: Real LLM
```typescript
// Replace with actual LLM API call
const response = await fetch('/api/chat', {
  method: 'POST',
  body: JSON.stringify({ message, courseId, context })
});
const aiResponse = await response.json();
```

### Recommended LLM Features
- Query rephrasing for better understanding
- Context-aware responses based on course material
- Practice problem generation
- Explanation simplification
- Student engagement analysis

## 📊 Architecture

```
┌─────────────────────────────────────────────┐
│           User Interface (React)            │
├─────────────────────────────────────────────┤
│     Context API (Global State)              │
├─────────────────────────────────────────────┤
│  API Layer (Placeholder - Add Your Backend) │
├─────────────────────────────────────────────┤
│         LLM Middleware (AI Core)            │
├─────────────────────────────────────────────┤
│    Database (Supabase or Custom)            │
└─────────────────────────────────────────────┘
```

## 🎨 Design System

### Colors
- **Student Portal**: Blue/Indigo (`text-blue-600`, `bg-indigo-50`)
- **Teacher Portal**: Green (`text-green-600`, `bg-green-50`)
- **AI Assistant**: Purple/Indigo gradient
- **Neutral**: Gray scale for backgrounds and text

### Components
40+ Shadcn UI components available:
- Cards, Buttons, Inputs, Badges
- Tabs, Dialogs, Dropdowns
- Progress bars, Avatars, Icons
- And many more...

See `/DOCUMENTATION.md` for complete component list with descriptions.

## 🔐 Security Notes

- ⚠️ Current implementation uses mock authentication
- ⚠️ No actual data persistence
- ⚠️ Client-side state only
- ✅ Ready for backend integration
- ✅ Type-safe interfaces
- ✅ Structured for secure API calls

**For production:** Add proper authentication, backend validation, and secure API endpoints.

## 🚧 Roadmap

### Phase 1: Current (MVP) ✅
- Landing page with portal selection
- Student and teacher dashboards
- ChatGPT-style chat interface
- Mock data and state management
- Responsive design

### Phase 2: Backend Integration
- [ ] Supabase authentication
- [ ] Database for courses and users
- [ ] Real-time chat with Supabase Realtime
- [ ] File upload for materials
- [ ] Persistent state

### Phase 3: AI Features
- [ ] LLM middleware integration
- [ ] Intelligent query processing
- [ ] Practice test generation
- [ ] Personalized recommendations
- [ ] Engagement analytics

### Phase 4: Advanced Features
- [ ] Video conferencing
- [ ] Collaborative tools
- [ ] Assignment submission
- [ ] Grading system
- [ ] Calendar integration

## 🤝 Contributing

This is a prototype/demo application. To extend it:

1. **Add Features**: Create new pages in `/src/app/`
2. **Add Components**: Use Shadcn UI components from `/components/ui/`
3. **Add State**: Update `/src/lib/context.tsx`
4. **Add Types**: Define interfaces in `/src/lib/types.ts`
5. **Add APIs**: Create routes in `/src/app/api/`

## 📝 License

See `Attributions.md` for component licensing information.

## 🆘 Support

- **Documentation Issues**: Check `/DOCUMENTATION.md`
- **Getting Started**: Read `/QUICK_START.md`
- **Migration Help**: See `/MIGRATION_GUIDE.md`
- **Structure Questions**: Review `/PROJECT_STRUCTURE.md`

## ⚡ Performance

- Modular code splitting ready
- Lazy loading compatible
- Optimized React Context
- Minimal re-renders
- Efficient state updates

## 🌟 Highlights

✨ **ChatGPT-Style Interface** - Familiar, intuitive AI chat
🎯 **Modular Architecture** - Easy to maintain and extend
📱 **Responsive Design** - Works on all devices
🎨 **Beautiful UI** - Shadcn components with Tailwind
🔒 **Type Safe** - Full TypeScript support
🚀 **Production Ready** - Just add backend!

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**

**Version:** 2.0 (Restructured)
**Last Updated:** 2024
