# Development Guide

Guide for developing, testing, and extending the portfolio website.

---

## 📋 Table of Contents

- [Development Setup](#development-setup)
- [Project Architecture](#project-architecture)
- [Development Workflow](#development-workflow)
- [Component Development](#component-development)
- [API Development](#api-development)
- [Database Development](#database-development)
- [Testing](#testing)
- [Debugging](#debugging)
- [Code Style](#code-style)
- [Performance Tips](#performance-tips)

---

## 🚀 Development Setup

### Prerequisites

- Node.js 18+ (check with `node --version`)
- pnpm 10+ (install with `npm install -g pnpm`)
- Git (for version control)
- VS Code (recommended editor)

### Initial Setup

```bash
# 1. Navigate to project
cd /home/ubuntu/marcus-chen-portfolio

# 2. Install dependencies
pnpm install

# 3. Setup database
pnpm db:push

# 4. Start development server
pnpm dev
```

**Access Points:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000/api/trpc
- Database UI: http://localhost:3000/db (if enabled)

### VS Code Extensions (Recommended)

- **ES7+ React/Redux/React-Native snippets**
- **Tailwind CSS IntelliSense**
- **TypeScript Vue Plugin**
- **Prettier - Code formatter**
- **ESLint**
- **GitLens**

---

## 🏗️ Project Architecture

### Directory Structure

```
marcus-chen-portfolio/
├── client/                          # Frontend (React)
│   ├── src/
│   │   ├── components/              # Reusable UI components
│   │   │   ├── Header.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Blog.tsx
│   │   │   ├── GitHub.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── MovieRecommenderCaseStudy.tsx
│   │   │   └── ui/                  # shadcn/ui components
│   │   ├── pages/
│   │   │   ├── Home.tsx             # Main page
│   │   │   └── NotFound.tsx         # 404 page
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx     # Theme provider
│   │   ├── lib/
│   │   │   └── trpc.ts              # tRPC client
│   │   ├── App.tsx                  # Main app component
│   │   ├── main.tsx                 # React entry
│   │   └── index.css                # Global styles
│   ├── public/
│   │   ├── favicon.ico
│   │   └── robots.txt
│   └── index.html                   # HTML template
│
├── server/                          # Backend (Node.js/Express)
│   ├── routers.ts                   # tRPC routes
│   ├── db.ts                        # Database queries
│   ├── storage.ts                   # S3 storage
│   └── _core/                       # Framework internals
│
├── drizzle/                         # Database
│   ├── schema.ts                    # Table definitions
│   ├── relations.ts                 # Table relationships
│   └── migrations/                  # Migration files
│
├── shared/                          # Shared code
│   ├── const.ts                     # Constants
│   └── types.ts                     # Shared types
│
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── tailwind.config.ts               # Tailwind config
├── vite.config.ts                   # Vite config
├── vitest.config.ts                 # Test config
└── README.md                        # Documentation
```

### Data Flow

```
User Browser
    ↓
React Components (client/src/components/)
    ↓
tRPC Client (client/src/lib/trpc.ts)
    ↓
HTTP Request → /api/trpc
    ↓
Express Server (server/_core/index.ts)
    ↓
tRPC Router (server/routers.ts)
    ↓
Database (MySQL/TiDB)
    ↓
Response → JSON
    ↓
React State Update
    ↓
Component Re-render
```

---

## 💻 Development Workflow

### 1. Create Feature Branch

```bash
# Create new branch for feature
git checkout -b feature/add-testimonials

# Or for bug fixes
git checkout -b fix/hero-photo-alignment
```

### 2. Make Changes

```bash
# Edit files in your editor
# Changes auto-refresh in browser (HMR)
```

### 3. Test Changes

```bash
# Type checking
pnpm check

# Run tests
pnpm test

# Format code
pnpm format
```

### 4. Commit Changes

```bash
# Stage changes
git add .

# Commit with descriptive message
git commit -m "feat: Add testimonials section with carousel"

# Push to remote
git push origin feature/add-testimonials
```

### 5. Create Pull Request

- Open GitHub
- Create PR from your branch to `main`
- Add description and screenshots
- Request review
- Merge after approval

---

## 🎨 Component Development

### Creating a New Component

**Step 1: Create Component File**

```typescript
// client/src/components/Testimonials.tsx

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  image?: string;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 bg-background">
      <div className="container max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-white mb-12">
          What People Say
        </h2>

        <div className="bg-card border border-border rounded-lg p-8">
          <blockquote className="text-xl text-gray-300 mb-6">
            "{current.quote}"
          </blockquote>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-white">{current.author}</p>
              <p className="text-sm text-gray-400">{current.role}</p>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={goToPrevious}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={goToNext}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="mt-6 flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-accent' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Add to Home Page**

```typescript
// client/src/pages/Home.tsx

import Testimonials from '@/components/Testimonials';

const testimonials = [
  {
    id: '1',
    quote: 'Shahzaman is an exceptional developer...',
    author: 'John Doe',
    role: 'CTO at TechCorp'
  },
  // ... more testimonials
];

export default function Home() {
  return (
    <div>
      {/* ... other sections ... */}
      <Testimonials testimonials={testimonials} />
    </div>
  );
}
```

### Component Best Practices

**1. Use TypeScript Interfaces**
```typescript
interface Props {
  title: string;
  items: Item[];
  onSelect?: (item: Item) => void;
}
```

**2. Memoize Components**
```typescript
import { memo } from 'react';

const ProjectCard = memo(function ProjectCard({ project }) {
  return <div>{project.title}</div>;
});
```

**3. Use Hooks Properly**
```typescript
// ✅ Good: Stable dependencies
const [items, setItems] = useState([]);
const memoizedItems = useMemo(() => items.sort(), [items]);

// ❌ Bad: New array every render
const memoizedItems = useMemo(() => items.sort(), []);
```

**4. Handle Loading States**
```typescript
const { data, isLoading, error } = trpc.projects.list.useQuery();

if (isLoading) return <Skeleton />;
if (error) return <Error message={error.message} />;
return <ProjectList projects={data} />;
```

---

## 🔌 API Development

### Adding a New API Endpoint

**Step 1: Define in Router**

```typescript
// server/routers.ts

import { z } from 'zod';
import { publicProcedure, router } from './_core/trpc';

export const appRouter = router({
  // ... existing routes ...

  testimonials: router({
    list: publicProcedure.query(async () => {
      // Fetch testimonials from database
      return [
        {
          id: '1',
          quote: 'Great developer!',
          author: 'John',
          role: 'CTO'
        }
      ];
    }),

    create: publicProcedure
      .input(z.object({
        quote: z.string(),
        author: z.string(),
        role: z.string()
      }))
      .mutation(async ({ input }) => {
        // Save to database
        return { success: true };
      }),
  }),
});
```

**Step 2: Use in Frontend**

```typescript
// client/src/components/Testimonials.tsx

import { trpc } from '@/lib/trpc';

export default function Testimonials() {
  const { data: testimonials, isLoading } = 
    trpc.testimonials.list.useQuery();

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {testimonials?.map((t) => (
        <div key={t.id}>{t.quote}</div>
      ))}
    </div>
  );
}
```

### Input Validation with Zod

```typescript
const createProjectSchema = z.object({
  title: z.string().min(5).max(100),
  description: z.string().min(20).max(1000),
  tags: z.array(z.string()).min(1),
  liveUrl: z.string().url().optional(),
  repoUrl: z.string().url(),
});

export const createProject = publicProcedure
  .input(createProjectSchema)
  .mutation(async ({ input }) => {
    // input is type-safe and validated
    return { success: true };
  });
```

---

## 🗄️ Database Development

### Defining Tables

**Step 1: Update Schema**

```typescript
// drizzle/schema.ts

import { mysqlTable, varchar, text, int, timestamp } from 'drizzle-orm/mysql-core';

export const testimonials = mysqlTable('testimonials', {
  id: int('id').autoincrement().primaryKey(),
  quote: text('quote').notNull(),
  author: varchar('author', { length: 255 }).notNull(),
  role: varchar('role', { length: 255 }).notNull(),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
});

export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = typeof testimonials.$inferInsert;
```

**Step 2: Generate Migration**

```bash
pnpm db:push
```

**Step 3: Add Query Helper**

```typescript
// server/db.ts

import { testimonials } from '../drizzle/schema';

export async function getTestimonials() {
  const db = await getDb();
  if (!db) return [];
  
  return await db
    .select()
    .from(testimonials)
    .orderBy(testimonials.createdAt);
}
```

### Database Relationships

```typescript
// drizzle/schema.ts

import { relations } from 'drizzle-orm';

export const usersRelations = relations(users, ({ many }) => ({
  projects: many(projects),
}));

export const projectsRelations = relations(projects, ({ one }) => ({
  author: one(users, {
    fields: [projects.authorId],
    references: [users.id],
  }),
}));
```

---

## 🧪 Testing

### Running Tests

```bash
# Run all tests
pnpm test

# Run specific test file
pnpm test server/auth.logout.test.ts

# Watch mode
pnpm test --watch

# Coverage report
pnpm test --coverage
```

### Writing Tests

```typescript
// server/testimonials.test.ts

import { describe, it, expect } from 'vitest';
import { appRouter } from './routers';

describe('testimonials', () => {
  it('should list all testimonials', async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    const testimonials = await caller.testimonials.list();

    expect(Array.isArray(testimonials)).toBe(true);
    expect(testimonials.length).toBeGreaterThan(0);
  });

  it('should create a testimonial', async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    const result = await caller.testimonials.create({
      quote: 'Great work!',
      author: 'John',
      role: 'Manager',
    });

    expect(result.success).toBe(true);
  });
});
```

---

## 🐛 Debugging

### Browser DevTools

**React DevTools**
- Install Chrome extension
- Inspect component props and state
- Track component re-renders
- Profile performance

**Network Tab**
- Monitor API calls
- Check response times
- Verify request/response format
- Debug CORS issues

### Server Debugging

**Console Logging**
```typescript
console.log('Debug info:', value);
console.error('Error occurred:', error);
console.table(arrayOfObjects);
```

**VS Code Debugger**
```json
// .vscode/launch.json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Launch Server",
      "program": "${workspaceFolder}/server/_core/index.ts",
      "preLaunchTask": "npm: dev"
    }
  ]
}
```

### Performance Profiling

**Lighthouse**
```bash
npm install -g lighthouse
lighthouse http://localhost:5173 --view
```

**React Profiler**
- Open DevTools → Profiler tab
- Record interactions
- Analyze performance
- Identify bottlenecks

---

## 📝 Code Style

### TypeScript

```typescript
// ✅ Good: Explicit types
interface User {
  id: number;
  name: string;
  email: string;
}

function getUser(id: number): Promise<User> {
  // ...
}

// ❌ Bad: Implicit any
function getUser(id) {
  // ...
}
```

### React Components

```typescript
// ✅ Good: Named export, clear props
export default function ProjectCard({ project }: { project: Project }) {
  return <div>{project.title}</div>;
}

// ❌ Bad: Inline types, unclear
export const Card = (props) => <div>{props.p.t}</div>;
```

### Tailwind CSS

```typescript
// ✅ Good: Semantic class names
<div className="flex items-center gap-4 p-6 bg-card rounded-lg border border-border">

// ❌ Bad: Excessive nesting
<div className="flex flex-col md:flex-row lg:flex-col">
```

### Naming Conventions

```typescript
// Components: PascalCase
function ProjectCard() {}

// Functions: camelCase
function getProjectStats() {}

// Constants: UPPER_SNAKE_CASE
const MAX_PROJECTS = 10;

// Variables: camelCase
const projectList = [];

// Types/Interfaces: PascalCase
interface Project {}
type ProjectStatus = 'active' | 'archived';
```

---

## ⚡ Performance Tips

### Component Optimization

```typescript
// 1. Memoize expensive components
import { memo } from 'react';

const ProjectCard = memo(function ProjectCard({ project }) {
  return <div>{project.title}</div>;
});

// 2. Use useCallback for stable function references
const handleClick = useCallback(() => {
  // ...
}, [dependency]);

// 3. Use useMemo for expensive calculations
const sortedProjects = useMemo(() => {
  return projects.sort((a, b) => b.stars - a.stars);
}, [projects]);
```

### API Optimization

```typescript
// 1. Batch requests
const [projects, skills] = await Promise.all([
  trpc.projects.list.useQuery(),
  trpc.skills.list.useQuery(),
]);

// 2. Cache data
const { data, isLoading } = trpc.projects.list.useQuery(
  {},
  { staleTime: 5 * 60 * 1000 } // 5 minutes
);

// 3. Lazy load components
const Testimonials = lazy(() => import('./Testimonials'));
```

### Database Optimization

```typescript
// 1. Index frequently queried columns
export const projects = mysqlTable('projects', {
  id: int('id').autoincrement().primaryKey(),
  authorId: int('authorId').notNull(),
  // ...
}, (table) => ({
  authorIdx: index('author_idx').on(table.authorId),
}));

// 2. Use select() to fetch only needed columns
const projects = await db
  .select({ id: projects.id, title: projects.title })
  .from(projects);

// 3. Implement pagination
const limit = 10;
const offset = (page - 1) * limit;
const results = await db.select().from(projects).limit(limit).offset(offset);
```

---

## 📚 Resources

### Documentation
- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [tRPC Docs](https://trpc.io/docs)
- [Drizzle ORM](https://orm.drizzle.team/docs)

### Tools
- [VS Code](https://code.visualstudio.com/)
- [Git](https://git-scm.com/)
- [Postman](https://www.postman.com/)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)

---

**Last Updated:** June 26, 2026  
**Development Version:** 1.0.0

For development questions or issues:
Email: ahmadshahzaman444@gmail.com
