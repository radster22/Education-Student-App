# EduConnect - Project Structure Guide

## 📁 Complete File Structure

```
educonnect/
│
├── 📄 App.tsx                              # Main entry point (exports src/app/App.tsx)
│
├── 📁 src/
│   ├── 📁 app/                             # Main application directory
│   │   │
│   │   ├── 📁 api/                         # API routes (for backend integration)
│   │   │   └── README.md                   # API documentation and examples
│   │   │
│   │   ├── 📁 landing/                     # Landing page module
│   │   │   └── page.tsx                    # Landing page component
│   │   │
│   │   ├── 📁 student/                     # Student portal module
│   │   │   ├── page.tsx                    # Student dashboard
│   │   │   └── 📁 chat/                    # Chat feature
│   │   │       └── page.tsx                # ChatGPT-style chat interface ⭐ NEW
│   │   │
│   │   ├── 📁 teacher/                     # Teacher portal module  
│   │   │   └── page.tsx                    # Teacher dashboard
│   │   │
│   │   ├── globals.css                     # Global styles (Tailwind v4)
│   │   ├── layout.tsx                      # Root layout wrapper
│   │   └── App.tsx                         # Main router component
│   │
│   ├── 📁 lib/                             # Shared utilities and logic
│   │   ├── types.ts                        # TypeScript interfaces
│   │   └── context.tsx                     # Global state management (React Context)
│   │
│   └── 📁 components/                      # Reusable components
│       ├── 📁 figma/
│       │   └── ImageWithFallback.tsx       # Protected component
│       └── 📁 ui/                          # Shadcn UI components
│           ├── accordion.tsx
│           ├── alert-dialog.tsx
│           ├── alert.tsx
│           ├── avatar.tsx
│           ├── badge.tsx
│           ├── button.tsx
│           ├── card.tsx
│           ├── input.tsx
│           ├── progress.tsx
│           ├── scroll-area.tsx             # Used in chat interface
│           ├── tabs.tsx
│           ├── sonner.tsx                  # Toast notifications
│           └── ... (40+ components)
│
├── 📁 components/                          # Legacy components directory
│   └── ui/                                 # Symlinked to src/components/ui
│
├── 📁 styles/                              # Legacy styles directory
│   └── globals.css                         # (Kept for compatibility)
│
├── 📄 DOCUMENTATION.md                     # Complete documentation
├── 📄 QUICK_START.md                       # Quick start guide ⭐ NEW
├── 📄 PROJECT_STRUCTURE.md                 # This file
└── 📄 Attributions.md
```

## 🗂️ Directory Purposes

### `/src/app/` - Application Pages
Main application directory following a modular structure. Each subdirectory represents a route/page.

- **`api/`** - Placeholder for backend API routes
- **`landing/`** - Landing page with portal selection
- **`student/`** - Student portal and features
  - **`chat/`** - AI-powered chat interface (NEW!)
- **`teacher/`** - Teacher portal and features
- **`globals.css`** - Tailwind v4 global styles
- **`layout.tsx`** - Root layout with toast notifications
- **`App.tsx`** - Main router that switches between pages

### `/src/lib/` - Shared Logic
Reusable utilities and application logic.

- **`types.ts`** - TypeScript interfaces (User, Course, ChatMessage, etc.)
- **`context.tsx`** - React Context for global state management

### `/src/components/` - UI Components
Reusable UI components, primarily from Shadcn UI.

- **`figma/`** - Figma-specific components (protected)
- **`ui/`** - 40+ Shadcn UI components

## 🔄 Data Flow

```
User Interaction
     ↓
Component (uses useApp hook)
     ↓
Context (src/lib/context.tsx)
     ↓
Global State Updates
     ↓
All Components Re-render with New State
```

## 🎯 Key Files to Know

### Entry Points
1. **`/App.tsx`** - Main entry, exports from `src/app/App.tsx`
2. **`/src/app/App.tsx`** - Router component, wraps everything in AppProvider

### State Management
3. **`/src/lib/context.tsx`** - Global state (user, courses, view, etc.)
4. **`/src/lib/types.ts`** - Type definitions

### Pages
5. **`/src/app/landing/page.tsx`** - Portal selection page
6. **`/src/app/student/page.tsx`** - Student dashboard
7. **`/src/app/student/chat/page.tsx`** - ⭐ Chat interface (NEW!)
8. **`/src/app/teacher/page.tsx`** - Teacher dashboard

### Layout
9. **`/src/app/layout.tsx`** - Root layout wrapper
10. **`/src/app/globals.css`** - Global styles

## 🆕 What's New in This Structure

### Previous Structure (Monolithic)
```
App.tsx (1 file with 800+ lines)
├── LandingPage component
├── StudentDashboard component  
└── TeacherDashboard component
```

### New Structure (Modular)
```
src/app/App.tsx (router only, ~30 lines)
├── landing/page.tsx (isolated component)
├── student/page.tsx (isolated component)
│   └── chat/page.tsx (NEW chat feature)
└── teacher/page.tsx (isolated component)
```

### Benefits:
✅ Easier to maintain and debug
✅ Clear separation of concerns
✅ Scalable architecture
✅ Better code organization
✅ Reusable state management
✅ Type-safe with shared interfaces

## 🚀 New Chat Feature

**Location:** `/src/app/student/chat/page.tsx`

**Features:**
- Collapsible sidebar with course list
- AI-powered conversation interface
- ChatGPT-style message bubbles
- Course-specific chat contexts
- Real-time message simulation

**How to Access:**
1. Login as student
2. Go to "My Courses" tab
3. Click "Continue Learning" on any course
4. Chat interface opens with AI assistant

## 📝 Import Path Examples

### From a page component (e.g., `/src/app/student/page.tsx`):
```typescript
import { useApp } from '../../lib/context';
import { Course } from '../../lib/types';
import { Button } from '../../components/ui/button';
```

### From context (e.g., `/src/lib/context.tsx`):
```typescript
import { User, Course } from './types';
import { createContext } from 'react';
```

### From main App (e.g., `/src/app/App.tsx`):
```typescript
import { AppProvider, useApp } from '../lib/context';
import LandingPage from './landing/page';
import StudentPage from './student/page';
```

## 🔧 Configuration Files

### Tailwind CSS v4
- **Config:** Inline in `/src/app/globals.css`
- **Custom Variables:** CSS custom properties for theming
- **Dark Mode:** Custom variant for dark mode support

### TypeScript
- **Strict Mode:** Enabled for type safety
- **Interfaces:** All defined in `/src/lib/types.ts`
- **Import Paths:** Relative imports (../../)

## 📚 Documentation Files

1. **`DOCUMENTATION.md`** - Complete app documentation
   - All components explained
   - UI component purposes
   - Navigation flow
   - State management details

2. **`QUICK_START.md`** - Developer quick start ⭐ NEW
   - How to use chat feature
   - State management examples
   - Customization tips
   - Common issues

3. **`PROJECT_STRUCTURE.md`** - This file
   - File structure overview
   - Directory purposes
   - Import path examples

4. **`/src/app/api/README.md`** - API documentation
   - Backend integration guide
   - Supabase examples
   - LLM middleware integration

## 🎨 Styling Approach

- **Framework:** Tailwind CSS v4.0
- **Location:** `/src/app/globals.css`
- **Components:** Shadcn UI components with Tailwind
- **Typography:** Custom base styles, avoid font size/weight classes
- **Theme:** CSS variables for easy customization

## 🔐 Protected Files

**DO NOT MODIFY:**
- `/src/components/figma/ImageWithFallback.tsx`
- `/styles/globals.css` (legacy, kept for compatibility)

## 🛠️ Development Workflow

1. **Edit Code** - Make changes in `/src/app/` or `/src/lib/`
2. **Check Types** - Verify TypeScript interfaces in `/src/lib/types.ts`
3. **Update Context** - Add/modify state in `/src/lib/context.tsx`
4. **Test Navigation** - Ensure view switching works
5. **Update Docs** - Document new features

## 📦 Component Usage Stats

**Most Used Components:**
- `Card`, `CardHeader`, `CardContent`, `CardTitle` - Layout
- `Button` - Actions
- `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` - Navigation
- `Avatar`, `AvatarFallback` - User display
- `Progress` - Course progress
- `Badge` - Status indicators
- `Input` - Form fields
- `ScrollArea` - Chat messages ⭐ NEW

## 🎯 Future Expansion

**Easy to Add:**
- New pages in `/src/app/[name]/page.tsx`
- New routes in `/src/app/App.tsx`
- New state in `/src/lib/context.tsx`
- New types in `/src/lib/types.ts`
- API routes in `/src/app/api/`

**Backend Integration:**
- Replace context mock data with API calls
- Add Supabase client in `/src/lib/supabase.ts`
- Create API routes in `/src/app/api/`
- Implement real-time subscriptions

## 📖 Related Documentation

- See **DOCUMENTATION.md** for complete component reference
- See **QUICK_START.md** for hands-on development guide
- See **`/src/app/api/README.md`** for backend integration
- See **Attributions.md** for licensing info

---

**Built with:** React, TypeScript, Tailwind CSS v4, Shadcn UI, Lucide Icons
