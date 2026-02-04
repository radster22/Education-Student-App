# EduConnect - Quick Start Guide

## Project Structure

```
educonnect/
├── App.tsx                          # Main entry point (exports from src/app/App.tsx)
├── src/
│   ├── app/
│   │   ├── api/                     # Backend API routes (placeholder)
│   │   ├── landing/page.tsx         # Landing page component
│   │   ├── student/
│   │   │   ├── page.tsx             # Student dashboard
│   │   │   └── chat/page.tsx        # Chat interface (NEW!)
│   │   ├── teacher/page.tsx         # Teacher dashboard
│   │   ├── globals.css              # Global styles (Tailwind v4)
│   │   ├── layout.tsx               # Root layout with Toaster
│   │   └── App.tsx                  # Main router component
│   ├── lib/
│   │   ├── types.ts                 # TypeScript interfaces
│   │   └── context.tsx              # Global state management
│   └── components/
│       └── ui/                      # Shadcn UI components
└── DOCUMENTATION.md                 # Full documentation
```

## How to Use the Chat Feature

### For Students:

1. **Login**: Click "Student Portal" on landing page
2. **Navigate to Courses**: Click "My Courses" tab
3. **Start Chat**: Click "Continue Learning" on any course card
4. **Chat Interface Opens**: 
   - Left sidebar shows all your courses
   - Main area displays chat with AI assistant
   - Bottom input bar for sending messages

### Chat Interface Features:

- **Toggle Sidebar**: Click the panel icon to hide/show course list
- **Switch Courses**: Click any course in sidebar to change chat context
- **Send Messages**: Type and press Enter or click Send button
- **AI Responses**: AI assistant responds automatically (simulated)
- **Back to Dashboard**: Click "Back to Dashboard" button in header

## State Management

All app state is managed through React Context:

```typescript
// Import the hook
import { useApp } from '../lib/context';

// Use in your component
const { currentUser, courses, setCurrentView, selectedCourse } = useApp();
```

**Available State:**
- `currentUser` - Currently logged in user
- `currentView` - Current page ('landing' | 'student' | 'teacher' | 'chat')
- `courses` - List of all courses
- `practiceTests` - List of practice tests
- `messages` - Chat messages
- `selectedCourse` - Currently selected course for chat
- Setter functions for all state values

## Adding New Features

### Add a New Page:

1. Create file in `/src/app/[page-name]/page.tsx`
2. Export default function component
3. Add route case in `/src/app/App.tsx` AppRouter
4. Add view type to `ViewType` in `/src/lib/types.ts`

### Add New Data Type:

1. Define interface in `/src/lib/types.ts`
2. Add state to context in `/src/lib/context.tsx`
3. Provide default mock data
4. Export getter/setter from context

### Modify Chat Interface:

Edit `/src/app/student/chat/page.tsx`
- Sidebar: Lines 40-70
- Chat messages: Lines 75-125
- Input area: Lines 130-150

## Navigation Methods

```typescript
// Navigate to different views
setCurrentView('landing');   // Go to landing page
setCurrentView('student');   // Go to student dashboard  
setCurrentView('teacher');   // Go to teacher dashboard
setCurrentView('chat');      // Go to chat interface

// Open chat for specific course
const course = courses.find(c => c.id === courseId);
setSelectedCourse(course);
setCurrentView('chat');

// Logout
setCurrentUser(null);
setCurrentView('landing');
```

## Customization Tips

### Change Chat AI Avatar Color:
In `/src/app/student/chat/page.tsx`, line ~150:
```typescript
<div className="h-full w-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
```
Change `from-purple-500 to-indigo-600` to your preferred gradient.

### Modify Sidebar Width:
In `/src/app/student/chat/page.tsx`, line ~55:
```typescript
className={`bg-white border-r border-gray-200 transition-all duration-300 ${
  sidebarOpen ? 'w-64' : 'w-0'
}`}
```
Change `w-64` to your preferred width.

### Add More Courses:
Edit `/src/lib/context.tsx`, add to the `courses` array:
```typescript
{
  id: '4',
  title: 'New Course Name',
  subject: 'Subject Name',
  description: 'Course description',
  instructor: 'Instructor Name',
  students: 0,
  schedule: 'Schedule TBD',
  progress: 0,
  materials: []
}
```

## Backend Integration (Next Steps)

### With Supabase:

1. **Install Supabase**: `npm install @supabase/supabase-js`
2. **Create Client**: In `/src/lib/supabase.ts`
3. **Replace Context Data**: Fetch from Supabase instead of mock data
4. **Add Real-time**: Subscribe to chat messages
5. **File Upload**: Use Supabase Storage for course materials

### LLM Middleware:

1. **Create API Route**: `/src/app/api/chat/route.ts`
2. **Connect to LLM**: Call your LLM service
3. **Update Chat Page**: Replace simulated response with API call
4. **Add Streaming**: Implement streaming responses

## Common Issues

**Q: Chat doesn't open when clicking "Continue Learning"**
- Ensure course has valid `id` field
- Check `selectedCourse` is being set in context
- Verify `currentView` changes to 'chat'

**Q: Sidebar won't toggle**
- Check `sidebarOpen` state updates
- Verify button onClick handlers are connected
- Ensure transition classes are applied

**Q: Messages don't appear**
- Check `chatMessages` state is updating
- Verify `scrollToBottom()` is called
- Ensure `messagesEndRef` is properly attached

## Development Workflow

1. **Start Development**: Run your dev server
2. **Make Changes**: Edit files in `/src/app/` or `/src/lib/`
3. **Test Navigation**: Ensure state persists across views
4. **Add Features**: Create new components/pages as needed
5. **Update Types**: Keep `/src/lib/types.ts` in sync

## File Import Paths

When creating new files, use these import paths:

```typescript
// From any page in src/app/[page]/
import { useApp } from '../../lib/context';
import { Course, User } from '../../lib/types';
import { Button } from '../../components/ui/button';

// From src/lib/
import { Button } from '../components/ui/button';

// From src/app/App.tsx
import { useApp } from '../lib/context';
import LandingPage from './landing/page';
```

## Next Steps

1. **Connect Backend**: Integrate Supabase or your preferred backend
2. **Add Authentication**: Implement real login/signup
3. **Enable Real AI**: Connect chat to LLM middleware
4. **Add File Upload**: Implement material upload functionality
5. **Create Practice Tests**: Build interactive test interface
6. **Add Analytics**: Implement student progress tracking

For detailed component documentation, see `/DOCUMENTATION.md`
