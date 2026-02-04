# EduConnect - Application Documentation

## Overview
EduConnect is an intelligent learning platform with AI-powered assistance designed for both students and teachers. The platform facilitates course management, practice testing, subject-based communication, and progress monitoring with AI-driven insights.

---

## Key Features (New in Restructured Version)

### 1. **Modular Architecture**
- Separated concerns with dedicated folders for landing, student, and teacher portals
- Centralized state management with React Context
- Shared TypeScript interfaces in `/src/lib/types.ts`

### 2. **ChatGPT-Style Chat Interface**
- **Collapsible Sidebar**: Toggle course list on/off
- **Course Switching**: Click any course in sidebar to switch chat context
- **AI-Powered Responses**: Simulated AI assistant with gradient avatar
- **Conversation UI**: Messages displayed in bubbles with timestamps
- **Persistent Context**: Each course maintains its own chat history
- **Keyboard Support**: Press Enter to send messages

### 3. **Enhanced Navigation**
- Click "Continue Learning" on any course card to enter chat interface
- Seamless navigation between dashboard and chat
- Back button returns to student dashboard
- State preserved across navigation

### 4. **Improved Code Organization**
- Pages separated into individual files
- Context-based state management
- Type-safe interfaces
- Clear separation of concerns

---

## Project Structure

```
├── App.tsx (Entry point - exports from src/app/App.tsx)
├── src/
│   ├── app/
│   │   ├── api/              # API routes (backend integration)
│   │   ├── landing/          # Landing page
│   │   │   └── page.tsx
│   │   ├── student/          # Student portal
│   │   │   ├── page.tsx      # Student dashboard
│   │   │   └── chat/         # Chat interface
│   │   │       └── page.tsx
│   │   ├── teacher/          # Teacher portal
│   │   │   └── page.tsx
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout wrapper
│   │   └── App.tsx           # Main app router
│   ├── lib/
│   │   ├── types.ts          # TypeScript interfaces
│   │   └── context.tsx       # App state context
│   └── components/
│       ├── figma/
│       └── ui/               # Shadcn UI components
├── components/               # Legacy component location (kept for compatibility)
├── styles/                   # Legacy styles location
└── DOCUMENTATION.md
```

---

## Application Structure

### Main Pages

#### 1. **Landing Page** (`src/app/landing/page.tsx`)
**Purpose:** Entry point for the application where users select their portal type.
**Location:** `/src/app/landing/page.tsx`

**Components Used:**
- `Card`, `CardHeader`, `CardContent`, `CardTitle` - Display portal selection cards
- `Button` - Portal selection (implicit via card click)
- `Badge` - Feature highlighting
- Icons from `lucide-react` - Visual indicators for features

**Features:**
- Dual portal selection (Student/Teacher)
- Feature overview for each role
- AI capabilities showcase
- Responsive grid layout

**Key Sections:**
- Portal selection cards with hover effects
- Feature grid showing platform capabilities
- AI-powered features section (Smart Learning, Progress Analytics, Interactive Support)

---

#### 2. **Student Dashboard** (`src/app/student/page.tsx`)
**Purpose:** Central hub for students to access courses, tests, chats, and track progress.
**Location:** `/src/app/student/page.tsx`

**Layout:**
- Header with branding and user info
- Tab-based navigation (Overview, My Courses, Practice Tests, Subject Chats)
- Main content area with cards and data visualizations

**Tabs:**

##### **Overview Tab**
- **Stats Cards:** Display enrolled courses count, practice test completion, and average scores
- **Recent Activity Card:** Shows recent student actions (currently placeholder)
- **Weekly Reminders Card:** Displays upcoming deadlines and tasks (currently placeholder)

##### **My Courses Tab**
- Course cards displaying:
  - Course title and instructor
  - Subject badge
  - Course description
  - Progress bar with percentage
  - Schedule and student count
  - "Continue Learning" button
- "Join New Course" action button

##### **Practice Tests Tab**
- Test cards showing:
  - Test title and subject
  - Question count and duration
  - Completion status with score badge
  - Start/Review buttons based on completion
- "AI-Generated Quiz" action button

##### **Subject Chats Tab**
- Main chat area with message thread
- Message input with send button
- Sidebar showing available subject chats with unread counts
- Real-time messaging interface (placeholder for backend integration)

---

#### 3. **Teacher Dashboard** (`src/app/teacher/page.tsx`)
**Purpose:** Administrative interface for teachers to manage courses, materials, and monitor students.
**Location:** `/src/app/teacher/page.tsx`

---

#### 4. **Chat Interface** (`src/app/student/chat/page.tsx`)
**Purpose:** ChatGPT-style AI-powered learning assistant for course-specific conversations.
**Location:** `/src/app/student/chat/page.tsx`

**Features:**
- **Collapsible Sidebar:** Lists all enrolled courses, switchable between different course chats
- **AI Assistant:** Bot icon with gradient background for AI responses
- **Message Thread:** Conversation-style interface with timestamps
- **Real-time Input:** Send messages with Enter key or Send button
- **Course Context:** Each course has its own dedicated chat thread

**Layout:**
- Left sidebar (collapsible) showing course list
- Main chat area with message history
- Bottom input bar for sending messages
- Header with course title and back navigation

**Interaction:**
- Click "Continue Learning" on any course card to open the chat
- Toggle sidebar with hamburger/panel icons
- Switch between course chats from the sidebar
- Messages appear in conversation bubbles (AI on left, user on right)

**Layout:**
- Header with branding and teacher identification
- Tab-based navigation (Overview, Manage Courses, Materials, Analytics)
- Main content area with management tools

**Tabs:**

##### **Overview Tab**
- **Stats Cards:** 
  - Total courses count
  - Total students across all courses
  - Average student progress
  - AI insights count
- **Recent Activity Card:** Teacher actions history (currently placeholder)
- **AI Recommendations Card:** AI-generated teaching suggestions (currently placeholder)

##### **Manage Courses Tab**
- Course management cards displaying:
  - Course title and subject
  - Student enrollment count
  - Average progress bar
  - Schedule information
  - Edit and Analytics buttons
- "Create New Course" action button

##### **Materials Tab**
- Material upload form with:
  - Course selection dropdown
  - Material title input
  - Description textarea
  - File upload area (drag-and-drop interface)
  - Upload action button

##### **Analytics Tab**
- **Engagement Patterns Card:** Placeholder for student engagement charts
- **Performance Trends Card:** Placeholder for performance analysis
- **Student Progress Overview Table:** Shows individual student progress (currently placeholder)
  - Student name
  - Course enrolled
  - Progress percentage with visual bar
  - Last active timestamp
  - Status badge (On Track, At Risk, Excellent)

---

## UI Components (components/ui/)

### Core Components

#### **accordion.tsx**
**Purpose:** Creates collapsible content sections  
**Use Case:** FAQ sections, nested navigation, expandable content lists

#### **alert-dialog.tsx**
**Purpose:** Modal dialog for critical user confirmations  
**Use Case:** Delete confirmations, important warnings, destructive actions

#### **alert.tsx**
**Purpose:** Display notification messages inline  
**Use Case:** Success messages, error notifications, informational alerts

#### **aspect-ratio.tsx**
**Purpose:** Maintains consistent width-to-height ratios  
**Use Case:** Responsive images, video embeds, media containers

#### **avatar.tsx**
**Purpose:** User profile images with fallback initials  
**Use Case:** User identification in headers, comments, message threads  
**Used In:** Student/Teacher dashboard headers, chat messages

#### **badge.tsx**
**Purpose:** Small status indicators and labels  
**Use Case:** Role indicators, status tags, notification counts  
**Used In:** Portal type badges, subject labels, unread message counts

#### **breadcrumb.tsx**
**Purpose:** Navigation path display  
**Use Case:** Deep navigation hierarchies, showing current location

#### **button.tsx**
**Purpose:** Interactive action triggers  
**Use Case:** Form submissions, navigation, triggering actions  
**Used In:** Throughout the app for all interactive actions  
**Variants:** default, outline, ghost, destructive, link

#### **calendar.tsx**
**Purpose:** Date selection interface  
**Use Case:** Assignment due dates, scheduling, date inputs

#### **card.tsx**
**Purpose:** Container for grouped content  
**Use Case:** Content organization, information grouping  
**Used In:** All dashboard sections, course displays, statistics  
**Components:** Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter

#### **carousel.tsx**
**Purpose:** Swipeable content slider  
**Use Case:** Image galleries, feature showcases, testimonials

#### **chart.tsx**
**Purpose:** Data visualization components  
**Use Case:** Progress charts, analytics dashboards, statistics  
**Built with:** Recharts library

#### **checkbox.tsx**
**Purpose:** Multi-select toggle input  
**Use Case:** Forms, filters, multi-item selection

#### **collapsible.tsx**
**Purpose:** Expandable/collapsible content sections  
**Use Case:** Optional details, long content management

#### **command.tsx**
**Purpose:** Keyboard-accessible command menu  
**Use Case:** Quick actions, search interfaces, command palettes

#### **context-menu.tsx**
**Purpose:** Right-click context menus  
**Use Case:** Additional options, contextual actions

#### **dialog.tsx**
**Purpose:** Modal overlays for focused content  
**Use Case:** Forms, detailed views, confirmations

#### **drawer.tsx**
**Purpose:** Slide-in panels from screen edges  
**Use Case:** Mobile navigation, filters, sidebars

#### **dropdown-menu.tsx**
**Purpose:** Menu of options triggered by button  
**Use Case:** User menus, action lists, settings

#### **form.tsx**
**Purpose:** Form validation with React Hook Form and Zod  
**Use Case:** Complex forms with validation requirements

#### **hover-card.tsx**
**Purpose:** Content preview on hover  
**Use Case:** User profile previews, link previews

#### **input-otp.tsx**
**Purpose:** One-time password entry  
**Use Case:** 2FA, verification codes

#### **input.tsx**
**Purpose:** Single-line text input field  
**Use Case:** Forms, search bars, text entry  
**Used In:** Chat input, material upload forms, course creation

#### **label.tsx**
**Purpose:** Accessible form field labels  
**Use Case:** Form inputs, checkboxes, radio buttons  
**Used In:** Material upload form

#### **menubar.tsx**
**Purpose:** Horizontal menu bar  
**Use Case:** Application menus, navigation bars

#### **navigation-menu.tsx**
**Purpose:** Accessible navigation links  
**Use Case:** Main navigation, mega menus

#### **pagination.tsx**
**Purpose:** Page navigation controls  
**Use Case:** Long lists, search results, tables

#### **popover.tsx**
**Purpose:** Floating content triggered by interaction  
**Use Case:** Tooltips, small forms, additional info

#### **progress.tsx**
**Purpose:** Visual progress indicator  
**Use Case:** Course completion, loading states  
**Used In:** Course progress bars, student analytics

#### **radio-group.tsx**
**Purpose:** Single-selection from multiple options  
**Use Case:** Forms, settings, exclusive choices

#### **resizable.tsx**
**Purpose:** Panels with adjustable sizes  
**Use Case:** Split views, flexible layouts

#### **scroll-area.tsx**
**Purpose:** Custom scrollable regions  
**Use Case:** Chat windows, long lists, constrained content

#### **select.tsx**
**Purpose:** Dropdown selection input  
**Use Case:** Forms, filters, option selection  
**Used In:** Course selection in material upload

#### **separator.tsx**
**Purpose:** Visual content divider  
**Use Case:** Section breaks, content organization  
**Used In:** Dashboard sections

#### **sheet.tsx**
**Purpose:** Slide-out panel (extended dialog)  
**Use Case:** Settings panels, detailed forms, sidebars

#### **sidebar.tsx**
**Purpose:** Persistent navigation sidebar  
**Use Case:** App navigation, multi-level menus

#### **skeleton.tsx**
**Purpose:** Loading placeholder animations  
**Use Case:** Content loading states

#### **slider.tsx**
**Purpose:** Range input control  
**Use Case:** Volume, brightness, numeric ranges

#### **sonner.tsx**
**Purpose:** Toast notification system  
**Use Case:** Feedback messages, alerts  
**Used In:** Login/logout notifications

#### **switch.tsx**
**Purpose:** Toggle on/off control  
**Use Case:** Settings, feature toggles

#### **table.tsx**
**Purpose:** Data table display  
**Use Case:** Structured data, lists  
**Used In:** Student progress overview in teacher analytics

#### **tabs.tsx**
**Purpose:** Tabbed navigation interface  
**Use Case:** Content organization, view switching  
**Used In:** Both student and teacher dashboards for main navigation  
**Components:** Tabs, TabsList, TabsTrigger, TabsContent

#### **textarea.tsx**
**Purpose:** Multi-line text input  
**Use Case:** Comments, descriptions, long-form text  
**Used In:** Material description in upload form

#### **toggle-group.tsx**
**Purpose:** Group of toggle buttons  
**Use Case:** View modes, formatting options

#### **toggle.tsx**
**Purpose:** Two-state button toggle  
**Use Case:** Feature toggles, view options

#### **tooltip.tsx**
**Purpose:** Hover information displays  
**Use Case:** Icon explanations, additional context

---

## Utility Files

### **use-mobile.ts**
**Purpose:** React hook to detect mobile viewports  
**Use Case:** Responsive behavior, conditional rendering

### **utils.ts**
**Purpose:** Utility functions (className merging, etc.)  
**Use Case:** Styling helpers, common utilities

---

## Special Components

### **ImageWithFallback.tsx** (components/figma/)
**Purpose:** Image component with automatic fallback  
**Use Case:** Handling missing images, placeholder displays  
**Note:** Protected file - do not modify

---

## Data Structures

### **User Interface**
```typescript
{
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher';
  avatar?: string;
}
```

### **Course Interface**
```typescript
{
  id: string;
  title: string;
  subject: string;
  description: string;
  instructor: string;
  students: number;
  schedule: string;
  progress?: number;
  materials: string[];
}
```

### **ChatMessage Interface**
```typescript
{
  id: string;
  sender: string;
  message: string;
  timestamp: Date;
  subject: string;
}
```

### **PracticeTest Interface**
```typescript
{
  id: string;
  title: string;
  subject: string;
  questions: number;
  duration: number;
  completed: boolean;
  score?: number;
}
```

---

## State Management

### Context-based State (`src/lib/context.tsx`)

The application uses React Context API for global state management through `AppProvider` and `useApp` hook.

**Global State:**
- `currentUser`: User object (null when logged out)
- `currentView`: Current page view ('landing' | 'student' | 'teacher' | 'chat')
- `courses`: Array of course objects (mock data)
- `practiceTests`: Array of practice test objects
- `messages`: Array of chat messages
- `selectedCourse`: Currently selected course for chat interface

**Usage:**
```typescript
import { useApp } from '../lib/context';

function MyComponent() {
  const { currentUser, setCurrentView, courses } = useApp();
  // Use state and setters
}
```

**Provider Wrapper:**
All components are wrapped in `<AppProvider>` in `src/app/App.tsx` to provide global state access.

**Note:** This is placeholder implementation. In production, this should be replaced with a backend system (e.g., Supabase) for persistent data storage, real-time updates, and multi-user support.

---

## Navigation Flow

```
Landing Page (/)
    ├── Click Student Portal → Student Dashboard (/student)
    │   ├── Overview Tab (default)
    │   ├── My Courses Tab
    │   │   └── Click "Continue Learning" → Chat Interface (/student/chat)
    │   ├── Practice Tests Tab
    │   └── Subject Chats Tab
    │
    └── Click Teacher Portal → Teacher Dashboard (/teacher)
        ├── Overview Tab (default)
        ├── Manage Courses Tab
        ├── Materials Tab
        └── Analytics Tab

Chat Interface (/student/chat)
    ├── Collapsible sidebar with course list
    ├── Main chat area with AI assistant
    ├── Message input and send
    └── Back button → Returns to Student Dashboard
```

**Navigation Method:**
- Uses `setCurrentView()` from context to change views
- No URL routing - single-page application
- State persists during navigation within the app
- Logout returns to Landing Page

---

## Styling

### Tailwind CSS v4.0
- Configuration in `/styles/globals.css`
- Custom CSS variables for theming
- Dark mode support via custom variant
- Typography base styles for h1-h4, p, label, button, input

### Design System
- **Primary Color:** Indigo for students, Green for teachers
- **Spacing:** Consistent padding and margins using Tailwind classes
- **Borders:** Rounded corners using `--radius` variables
- **Typography:** Base font size defined in CSS variables
- **Shadows:** Hover effects on interactive cards

---

## Icons

**Library:** lucide-react  
**Usage:** Imported individually to reduce bundle size

**Common Icons:**
- `GraduationCap` - Branding, teacher role
- `User` - Student role
- `BookOpen` - Courses
- `Brain` - AI features, practice tests
- `MessageCircle` - Chat, messaging
- `Calendar` - Scheduling
- `Upload` - File uploads
- `BarChart3` - Analytics, statistics
- `Bell` - Notifications
- `Settings` - Configuration
- `LogOut` - Sign out

---

## Future Enhancements (Backend Integration)

### Recommended Integrations:
1. **Authentication:** User login/signup with Supabase Auth
2. **Database:** Course, user, and message storage with Supabase Database
3. **Storage:** File uploads for materials with Supabase Storage
4. **Real-time:** Live chat and notifications with Supabase Realtime
5. **AI Integration:** Connect LLM middleware for:
   - Query rephrasing
   - Practice test generation
   - Engagement analysis
   - Personalized recommendations

### API Endpoints Needed:
- `/api/courses` - CRUD operations for courses
- `/api/tests` - Practice test management
- `/api/messages` - Chat message handling
- `/api/materials` - File upload/download
- `/api/analytics` - Student progress tracking
- `/api/ai/recommendations` - AI-generated insights

---

## Development Notes

1. **Mock Data:** Current implementation uses minimal placeholder data. Replace with actual backend integration.

2. **Protected Files:** Do not modify `/components/figma/ImageWithFallback.tsx`

3. **Typography:** Do not use Tailwind classes for font-size, font-weight, or line-height unless specifically needed. Typography is handled by CSS variables.

4. **Responsive Design:** Application is responsive by default using Tailwind's responsive classes.

5. **Toast Notifications:** Import toast from `sonner@2.0.3` (specific version required).

---

## Getting Started for Developers

1. **Components are modular:** Each dashboard is a separate component, making it easy to modify individually.

2. **Adding new features:**
   - For new tabs: Add TabsTrigger in TabsList and TabsContent in Tabs
   - For new cards: Use Card components with appropriate content
   - For new forms: Use Input, Textarea, Label, Button components

3. **Styling conventions:**
   - Use Tailwind utility classes
   - Maintain consistent spacing (mb-4, mb-6, mb-8 for margins)
   - Keep hover effects for interactive elements
   - Use semantic color classes (text-gray-500, text-blue-600, etc.)

4. **State updates:**
   - Currently using local state - modify setState calls
   - Future: Replace with API calls to backend

---

## Component Dependency Tree

```
App.tsx (Entry Point)
└── src/app/App.tsx (Main Router)
    ├── AppProvider (Context Wrapper)
    ├── RootLayout (Layout with Toaster)
    └── AppRouter (View Switcher)
        ├── Landing Page (src/app/landing/page.tsx)
        │   ├── Card, CardHeader, CardContent, CardTitle
        │   ├── Button
        │   ├── Badge
        │   └── Icons (lucide-react)
        │
        ├── Student Dashboard (src/app/student/page.tsx)
        │   ├── Avatar, AvatarFallback
        │   ├── Badge
        │   ├── Button
        │   ├── Tabs, TabsList, TabsTrigger, TabsContent
        │   ├── Card, CardHeader, CardContent, CardTitle
        │   ├── Progress
        │   ├── Input
        │   └── Icons (lucide-react)
        │
        ├── Chat Interface (src/app/student/chat/page.tsx)
        │   ├── ScrollArea
        │   ├── Avatar, AvatarFallback
        │   ├── Button
        │   ├── Input
        │   ├── Badge
        │   └── Icons (lucide-react)
        │
        └── Teacher Dashboard (src/app/teacher/page.tsx)
            ├── Avatar, AvatarFallback
            ├── Badge
            ├── Button
            ├── Tabs, TabsList, TabsTrigger, TabsContent
            ├── Card, CardHeader, CardContent, CardTitle
            ├── Progress
            ├── Input
            ├── Textarea
            ├── Label
            └── Icons (lucide-react)
```

---

## Best Practices

1. **Always provide unique keys** when mapping over arrays
2. **Use semantic HTML** for accessibility
3. **Maintain consistent spacing** throughout the application
4. **Test responsive layouts** on different screen sizes
5. **Keep components focused** - each component should have a single responsibility
6. **Comment complex logic** for future maintainers
7. **Follow the existing patterns** when adding new features

---

## Troubleshooting

**Issue:** Toast notifications not appearing  
**Solution:** Ensure `toast` is imported from `sonner@2.0.3` with the version specified

**Issue:** Styles not applying  
**Solution:** Check that Tailwind classes are spelled correctly and that custom variables are defined in globals.css

**Issue:** Icons not rendering  
**Solution:** Verify lucide-react icons are imported at the top of the file

---

This documentation provides a comprehensive overview of the EduConnect platform architecture, components, and development guidelines. For specific implementation details, refer to the individual component files.
