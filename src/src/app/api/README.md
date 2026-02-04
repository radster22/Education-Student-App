# API Directory

This directory is reserved for API route handlers and backend integration.

## Recommended Structure

```
api/
├── courses/
│   ├── route.ts          # GET /api/courses - List all courses
│   └── [id]/
│       └── route.ts      # GET/PUT/DELETE /api/courses/[id]
├── users/
│   ├── route.ts          # GET /api/users
│   └── [id]/
│       └── route.ts      # GET/PUT/DELETE /api/users/[id]
├── chat/
│   └── route.ts          # POST /api/chat - Send chat messages to LLM
├── tests/
│   └── route.ts          # GET/POST /api/tests - Practice test management
└── analytics/
    └── route.ts          # GET /api/analytics - Student analytics
```

## Integration with Supabase

For a production application, you would typically:

1. **Authentication**: Use Supabase Auth for user login/signup
2. **Database**: Store courses, users, messages in Supabase Database
3. **Storage**: Upload materials to Supabase Storage
4. **Real-time**: Enable real-time chat with Supabase Realtime subscriptions
5. **Edge Functions**: Deploy AI middleware as Supabase Edge Functions

## Example API Route

```typescript
// api/courses/route.ts
export async function GET(request: Request) {
  // Fetch courses from Supabase
  const { data, error } = await supabase
    .from('courses')
    .select('*');
    
  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  
  return Response.json({ courses: data });
}
```

## LLM Middleware Integration

The chat API endpoint would connect to your LLM middleware for:
- Query rephrasing and simplification
- AI-powered responses
- Context-aware explanations
- Practice test generation

```typescript
// api/chat/route.ts
export async function POST(request: Request) {
  const { message, courseId } = await request.json();
  
  // Call your LLM middleware
  const response = await fetch('YOUR_LLM_ENDPOINT', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, courseId })
  });
  
  const data = await response.json();
  return Response.json(data);
}
```
