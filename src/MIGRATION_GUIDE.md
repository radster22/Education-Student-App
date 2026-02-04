# Migration Guide - Old to New Structure

## Overview

This guide helps you understand the changes from the monolithic App.tsx to the new modular structure.

## What Changed?

### Before (Single File)
```
App.tsx (800+ lines)
├── Interfaces (User, Course, etc.)
├── Mock data (courses, tests, messages)
├── handleLogin()
├── handleLogout()
├── LandingPage component
├── StudentDashboard component
└── TeacherDashboard component
```

### After (Modular Structure)
```
src/
├── lib/
│   ├── types.ts (Interfaces)
│   └── context.tsx (State + Mock data)
└── app/
    ├── App.tsx (Router only)
    ├── landing/page.tsx (LandingPage)
    ├── student/
    │   ├── page.tsx (StudentDashboard)
    │   └── chat/page.tsx (NEW!)
    └── teacher/page.tsx (TeacherDashboard)
```

## Component Mapping

### Old Location → New Location

| Old (Single File) | New (Modular) |
|------------------|---------------|
| `interface User { ... }` | `/src/lib/types.ts` |
| `interface Course { ... }` | `/src/lib/types.ts` |
| `useState` for courses, tests | `/src/lib/context.tsx` |
| `LandingPage()` | `/src/app/landing/page.tsx` |
| `StudentDashboard()` | `/src/app/student/page.tsx` |
| `TeacherDashboard()` | `/src/app/teacher/page.tsx` |
| N/A (didn't exist) | `/src/app/student/chat/page.tsx` ⭐ |

## State Management Changes

### Old: Local useState
```typescript
// In App.tsx
const [currentUser, setCurrentUser] = useState<User | null>(null);
const [courses, setCourses] = useState<Course[]>([...]);

// Props drilling
<StudentDashboard user={currentUser} courses={courses} />
```

### New: Context API
```typescript
// In src/lib/context.tsx
export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [courses, setCourses] = useState<Course[]>([...]);
  // ... provide to children
}

// In any component
import { useApp } from '../../lib/context';

function MyComponent() {
  const { currentUser, courses } = useApp();
  // No props drilling needed!
}
```

## Navigation Changes

### Old: Conditional Rendering
```typescript
if (currentView === 'landing') {
  return <LandingPage />;
} else if (currentView === 'student') {
  return <StudentDashboard />;
}
```

### New: Router Component
```typescript
function AppRouter() {
  const { currentView } = useApp();
  
  switch (currentView) {
    case 'landing': return <LandingPage />;
    case 'student': return <StudentPage />;
    case 'teacher': return <TeacherPage />;
    case 'chat': return <ChatPage />; // NEW!
    default: return <LandingPage />;
  }
}
```

## Import Statement Changes

### Old Structure
```typescript
// Everything in one file, no imports needed for components
import { Card } from './components/ui/card';
import { Button } from './components/ui/button';
```

### New Structure
```typescript
// In page components
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { useApp } from '../../lib/context';
import { User, Course } from '../../lib/types';
```

## Function Location Changes

### Authentication Functions

**Old:**
```typescript
// In App.tsx
const handleLogin = (role: 'student' | 'teacher') => {
  const user: User = { ... };
  setCurrentUser(user);
  setCurrentView(role);
};
```

**New:**
```typescript
// In src/app/landing/page.tsx
import { useApp } from '../../lib/context';

const { setCurrentUser, setCurrentView } = useApp();

const handleLogin = (role: 'student' | 'teacher') => {
  const user: User = { ... };
  setCurrentUser(user);
  setCurrentView(role);
};
```

### Logout Function

**Old:**
```typescript
// Defined in App.tsx, passed as prop
const handleLogout = () => {
  setCurrentUser(null);
  setCurrentView('landing');
};

<StudentDashboard onLogout={handleLogout} />
```

**New:**
```typescript
// Defined in each page that needs it
import { useApp } from '../../lib/context';

const { setCurrentUser, setCurrentView } = useApp();

const handleLogout = () => {
  setCurrentUser(null);
  setCurrentView('landing');
};

// No props needed!
```

## New Features Added

### 1. Chat Interface (Completely New)

**Location:** `/src/app/student/chat/page.tsx`

**Features:**
- Collapsible sidebar with course list
- AI-powered chat assistant
- Course-specific conversations
- Message history with timestamps
- ChatGPT-style UI

**Access:**
```typescript
// In student/page.tsx
const handleContinueLearning = (courseId: string) => {
  const course = courses.find(c => c.id === courseId);
  setSelectedCourse(course);
  setCurrentView('chat');
};

<Button onClick={() => handleContinueLearning(course.id)}>
  Continue Learning
</Button>
```

### 2. Global State Context

**Location:** `/src/lib/context.tsx`

**Benefits:**
- No props drilling
- Shared state across all components
- Easy to add new state
- Type-safe with TypeScript

### 3. Type Definitions

**Location:** `/src/lib/types.ts`

**Benefits:**
- Centralized interface definitions
- Easy to maintain
- Reusable across all files
- IntelliSense support

## Breaking Changes

### 1. Props No Longer Needed

**Old:**
```typescript
<StudentDashboard 
  user={currentUser}
  courses={courses}
  onLogout={handleLogout}
/>
```

**New:**
```typescript
<StudentPage />
// Component gets everything from context
```

### 2. Import Paths Changed

**Old:**
```typescript
import { Card } from './components/ui/card';
```

**New:**
```typescript
// From page components
import { Card } from '../../components/ui/card';

// From context/types
import { Card } from '../components/ui/card';
```

### 3. State Access Changed

**Old:**
```typescript
// Direct access to state in App.tsx
setCurrentView('student');
```

**New:**
```typescript
// Access through useApp hook
const { setCurrentView } = useApp();
setCurrentView('student');
```

## Migration Steps

If you have custom code in the old App.tsx:

### Step 1: Move Interfaces
```typescript
// Find all interface definitions in old App.tsx
// Move them to /src/lib/types.ts
// Export each interface
```

### Step 2: Move State to Context
```typescript
// Find all useState declarations
// Move to /src/lib/context.tsx
// Add to context value
// Export through useApp hook
```

### Step 3: Split Components
```typescript
// Find each major component (LandingPage, StudentDashboard, etc.)
// Move to appropriate /src/app/[name]/page.tsx
// Update imports to use relative paths
// Replace props with useApp() hook calls
```

### Step 4: Update Functions
```typescript
// Find all handler functions
// Move to the component that uses them
// Update to use context instead of props
```

### Step 5: Test Navigation
```typescript
// Verify all setCurrentView calls work
// Test login/logout flow
// Check course selection
// Verify new chat feature
```

## Common Migration Issues

### Issue 1: Import Errors

**Problem:**
```typescript
Error: Cannot find module './components/ui/card'
```

**Solution:**
```typescript
// Update to relative path from new location
import { Card } from '../../components/ui/card';
```

### Issue 2: State Not Updating

**Problem:**
```typescript
// State changes don't reflect in UI
```

**Solution:**
```typescript
// Make sure component is wrapped in AppProvider
// Check you're using setters from useApp(), not local state
const { setCurrentView } = useApp(); // ✓ Correct
```

### Issue 3: Props Not Found

**Problem:**
```typescript
// Old component expected props that no longer exist
```

**Solution:**
```typescript
// Replace props with context
// Old
function StudentPage({ user, courses }) { ... }

// New
function StudentPage() {
  const { currentUser, courses } = useApp();
  // ...
}
```

## Advantages of New Structure

### 1. **Modularity**
- Each page is independent
- Easy to find and edit specific features
- Reduced cognitive load

### 2. **Scalability**
- Easy to add new pages
- Can split large pages into sub-pages
- Clear structure for team collaboration

### 3. **Maintainability**
- Smaller files are easier to understand
- Clear separation of concerns
- Reduced merge conflicts

### 4. **Type Safety**
- Centralized type definitions
- Consistent interfaces across app
- Better IDE support

### 5. **State Management**
- No props drilling
- Easy to share state
- Cleaner component APIs

## Where to Find Things Now

| What | Old Location | New Location |
|------|-------------|--------------|
| User interface | App.tsx | /src/lib/types.ts |
| Course data | App.tsx state | /src/lib/context.tsx |
| Login logic | App.tsx | /src/app/landing/page.tsx |
| Student UI | App.tsx | /src/app/student/page.tsx |
| Teacher UI | App.tsx | /src/app/teacher/page.tsx |
| Chat UI | N/A | /src/app/student/chat/page.tsx |
| Global styles | /styles/globals.css | /src/app/globals.css |

## Quick Reference

### Access State Anywhere:
```typescript
import { useApp } from '../../lib/context';
const { currentUser, courses, setCurrentView } = useApp();
```

### Navigate to Page:
```typescript
setCurrentView('landing' | 'student' | 'teacher' | 'chat');
```

### Add New State:
1. Add to context in `/src/lib/context.tsx`
2. Export from context value
3. Use in components with `useApp()`

### Create New Page:
1. Create `/src/app/[name]/page.tsx`
2. Add case in `/src/app/App.tsx` router
3. Add view type to `/src/lib/types.ts`

## Need Help?

- **Full Documentation:** See `DOCUMENTATION.md`
- **Quick Start:** See `QUICK_START.md`
- **Structure Guide:** See `PROJECT_STRUCTURE.md`
- **API Integration:** See `/src/app/api/README.md`

---

**Questions?** The new structure is designed to be more intuitive. If something is unclear, check the documentation files listed above.
