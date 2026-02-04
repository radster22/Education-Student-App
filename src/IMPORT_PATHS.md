# Import Path Reference

This document provides a quick reference for import paths across the project.

## Import Path Rules

### From `/src/app/landing/page.tsx` or `/src/app/student/page.tsx` or `/src/app/teacher/page.tsx`:

```typescript
// UI Components (3 levels up to /components/ui/)
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';

// Lib files (2 levels up to /src/lib/)
import { useApp } from '../../lib/context';
import { User, Course } from '../../lib/types';

// External packages
import { toast } from 'sonner@2.0.3';
import { BookOpen } from 'lucide-react';
```

### From `/src/app/student/chat/page.tsx`:

```typescript
// UI Components (4 levels up to /components/ui/)
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';

// Lib files (3 levels up to /src/lib/)
import { useApp } from '../../../lib/context';
import { ChatMessage } from '../../../lib/types';

// External packages
import { Send } from 'lucide-react';
```

### From `/src/app/layout.tsx`:

```typescript
// UI Components (3 levels up to /components/ui/)
import { Toaster } from '../../../components/ui/sonner';

// Styles (relative in same directory)
import './globals.css';
```

### From `/src/app/App.tsx`:

```typescript
// Lib files (1 level up to /src/lib/)
import { AppProvider, useApp } from '../lib/context';

// Pages (relative in same directory structure)
import RootLayout from './layout';
import LandingPage from './landing/page';
import StudentPage from './student/page';
import TeacherPage from './teacher/page';
import ChatPage from './student/chat/page';
```

### From `/src/lib/context.tsx` or `/src/lib/types.ts`:

```typescript
// React imports
import React, { createContext } from 'react';

// Types (same directory)
import { User, Course } from './types';
```

## Quick Reference Table

| From Location | To UI Components | To Lib Files |
|--------------|------------------|--------------|
| `/src/app/landing/page.tsx` | `../../../components/ui/` | `../../lib/` |
| `/src/app/student/page.tsx` | `../../../components/ui/` | `../../lib/` |
| `/src/app/teacher/page.tsx` | `../../../components/ui/` | `../../lib/` |
| `/src/app/student/chat/page.tsx` | `../../../../components/ui/` | `../../../lib/` |
| `/src/app/layout.tsx` | `../../../components/ui/` | N/A |
| `/src/app/App.tsx` | N/A | `../lib/` |

## Component Locations

### UI Components
All Shadcn UI components are located in:
```
/components/ui/
├── button.tsx
├── card.tsx
├── input.tsx
├── tabs.tsx
├── avatar.tsx
├── badge.tsx
├── progress.tsx
├── scroll-area.tsx
├── sonner.tsx
└── ... (40+ more)
```

### Library Files
Shared logic and types are in:
```
/src/lib/
├── types.ts    # TypeScript interfaces
└── context.tsx # Global state management
```

### Application Pages
All pages are in:
```
/src/app/
├── App.tsx           # Main router
├── layout.tsx        # Root layout
├── landing/page.tsx  # Landing page
├── student/
│   ├── page.tsx      # Student dashboard
│   └── chat/page.tsx # Chat interface
└── teacher/page.tsx  # Teacher dashboard
```

## Common Mistakes to Avoid

❌ **Wrong:** `import { Button } from '../../components/ui/button'` (from `/src/app/landing/page.tsx`)
✅ **Correct:** `import { Button } from '../../../components/ui/button'`

❌ **Wrong:** `import { useApp } from '../lib/context'` (from `/src/app/landing/page.tsx`)
✅ **Correct:** `import { useApp } from '../../lib/context'`

❌ **Wrong:** `import { Toaster } from '../../components/ui/sonner'` (from `/src/app/layout.tsx`)
✅ **Correct:** `import { Toaster } from '../../../components/ui/sonner'`

## Counting Levels

To determine the correct path, count backwards from your file to the root:

### Example from `/src/app/student/page.tsx` to `/components/ui/button.tsx`:
```
/src/app/student/page.tsx
         ↑      ↑
       Level 1  Level 2
         ↑
       Level 3
/components/ui/button.tsx
```
Result: `../../../components/ui/button`

### Example from `/src/app/student/page.tsx` to `/src/lib/context.tsx`:
```
/src/app/student/page.tsx
         ↑      ↑
       Level 1  Level 2
    /src/lib/context.tsx
```
Result: `../../lib/context`

## External Package Imports

These don't use relative paths:
```typescript
import { toast } from 'sonner@2.0.3';  // Specific version required
import { BookOpen, Send } from 'lucide-react';
import React from 'react';
```

## Tips

1. **Use IDE autocomplete:** Most IDEs will suggest the correct path
2. **Count up from your file:** Each `../` goes up one directory level
3. **Remember the structure:** 
   - UI components are at project root: `/components/ui/`
   - Lib files are in src: `/src/lib/`
   - Pages are in src/app: `/src/app/*/page.tsx`
4. **Check errors:** Import errors usually mean wrong number of `../`

## Visual Directory Tree

```
/ (root)
├── components/
│   └── ui/          ← UI components here
├── src/
│   ├── lib/         ← Shared logic here
│   └── app/         ← Pages here
│       ├── landing/
│       ├── student/
│       │   └── chat/
│       └── teacher/
└── App.tsx          ← Main entry
```

---

When in doubt, trace the path from your file back to root, then down to target file!
