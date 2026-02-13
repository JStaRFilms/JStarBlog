# Coding Guidelines — J-Star Blog

> **This document is the LAW.** Follow it without exception.

---

## 🛑 The Verification Protocol (MANDATORY)

### After EVERY TypeScript/TSX File Edit

```bash
npx tsc --noEmit
```

**If this command fails:**
1. **STOP.** Do not touch another file.
2. Read the error message carefully.
3. Fix the type error.
4. Re-run the command.
5. Only proceed when it passes.

### Before Any Handoff or "Done" Claim

```bash
python scripts/vibe-verify.py
```

All checks must pass. No exceptions.

---

## The Blueprint & Build Protocol

### Phase 1: Blueprint (Before Writing Code)

Before implementing any non-trivial feature:

1. **Context Analysis**
   - Check `docs/features/` for existing feature requirements
   - Check `docs/issues/` for the specific FR issue
   - Identify potential impact on other features

2. **Create the Plan**
   - Reference the FR requirement doc for scope
   - Create implementation notes in `docs/features/FeatureName.md`

3. **Get Approval**
   - Present the plan to the user
   - Wait for explicit approval before coding

### Phase 2: Build (Implementation)

1. **Announce**: "Implementing FR-XXX: [Title]"
2. **Reference**: Open `docs/issues/FR-XXX.md` for acceptance criteria
3. **Implement**: One file at a time
4. **Verify**: `npx tsc --noEmit` after each file
5. **Mark Complete**: Check off acceptance criteria as you complete them
6. **Update Issue**: Edit the issue file to reflect progress

### Phase 3: Finalization

1. Run `python scripts/vibe-verify.py`
2. Update all acceptance criteria checkboxes
3. Generate handoff summary

---

## Full-Stack Type Safety

### The Golden Rule

> If you change the backend, the frontend MUST type-check.
> If type-check fails, THE CHANGE BROKE SOMETHING.
> Fix it before moving on.

### How It Works

1. **Prisma Schema Changes** → `npx prisma generate` → Type-check all consumers
2. **Service Changes** → Server Actions and pages must type-check
3. **Server Component Changes** → Props must align with parent
4. **Zod Schema Changes** → Inferred types must match usage

---

## Next.js App Router Architecture

### Server vs Client Components

| Use Server Components For | Use Client Components For |
|---------------------------|---------------------------|
| Data fetching | Event handlers (`onClick`) |
| Database access (Prisma) | `useState`, `useEffect` |
| Rendering static content | Browser APIs (`localStorage`) |
| Accessing services | Interactivity (forms, editors) |

**Default**: Server Component (no directive)
**Client**: Add `'use client'` at top of file

### Data Fetching

```tsx
// ✅ GOOD: Fetch in Server Component
async function PostList() {
  const posts = await postService.getPublished();
  return <ul>{posts.map(p => <PostCard key={p.id} post={p} />)}</ul>;
}

// ❌ BAD: useEffect fetching
'use client';
function PostList() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    fetch('/api/posts').then(r => r.json()).then(setPosts);
  }, []);
}
```

### Route Structure

```
app/
├── (public)/              # Public blog (route group)
│   ├── page.tsx           # Blog listing
│   ├── [slug]/page.tsx    # Post page
│   ├── tags/[slug]/       # Tag filtered
│   ├── categories/[slug]/ # Category filtered
│   └── layout.tsx
├── admin/                 # Admin dashboard
│   ├── page.tsx           # Post list / dashboard
│   ├── posts/new/         # Create post
│   ├── posts/[id]/edit/   # Edit post
│   ├── tags/              # Tag management
│   ├── categories/        # Category management
│   └── layout.tsx
├── api/
│   ├── posts/[id]/views/route.ts
│   ├── upload/route.ts
│   └── feed/route.ts
├── layout.tsx
└── globals.css
```

---

## File Structure (Feature-Sliced Design)

```
src/
├── app/                        # Next.js App Router (pages + API)
├── features/                   # Business domains
│   └── [featureName]/
│       ├── components/         # Feature-specific UI
│       ├── hooks/              # Feature-specific hooks
│       ├── actions/            # Server Actions
│       ├── services/           # Business logic
│       │   └── [name].service.ts
│       └── types.ts            # Feature types
├── components/
│   ├── ui/                     # shadcn/ui components (Button, Card, etc.)
│   └── layout/                 # Shared layout (Header, Footer, Sidebar)
├── lib/
│   ├── prisma.ts               # Prisma client singleton
│   ├── utils.ts                # Shared utilities (cn, slugify, etc.)
│   └── validations/            # Zod schemas
├── types/                      # Global types
└── scripts/
    └── vibe-verify.py          # Verification script
```

### Naming Conventions

| Item | Convention | Example |
|------|-----------|---------|
| Feature directories | `camelCase` | `features/posts/` |
| Components | `PascalCase.tsx` | `PostCard.tsx` |
| Hooks | `camelCase` prefixed `use` | `useEditor.ts` |
| Services | `camelCase.service.ts` | `post.service.ts` |
| Server Actions | `camelCase` in `actions/` dir | `actions/createPost.ts` |
| Zod schemas | `camelCase` + `Schema` suffix | `createPostSchema` |
| Types/Interfaces | `PascalCase` | `CreatePostInput` |
| CSS | Tailwind utilities only | — |
| Database models | `PascalCase` | `model Post {}` |
| Database fields | `camelCase` | `readingTime` |
| Enum values | `SCREAMING_SNAKE_CASE` | `DRAFT`, `PUBLISHED` |

### Import Order

```typescript
// 1. React / Next.js
import { useState } from 'react';
import Link from 'next/link';

// 2. Third-party libraries
import { z } from 'zod';
import { useEditor } from '@tiptap/react';

// 3. Internal: lib / utils
import { cn } from '@/lib/utils';
import { db } from '@/lib/prisma';

// 4. Internal: features / components
import { postService } from '@/features/posts/services/post.service';
import { Button } from '@/components/ui/button';

// 5. Internal: types
import type { Post } from '@prisma/client';
```

---

## Component Rules

### The 200-Line Rule

A component file exceeding **200 lines** is a code smell.

**When you hit the limit:**
1. Extract logic into a custom hook (`useXxx`)
2. Extract sub-components into separate files
3. Move business logic to a service file

### Props & Types

```tsx
// ✅ GOOD: Interface for props
interface PostCardProps {
  post: Post;
  onDelete?: (id: string) => void;
}

function PostCard({ post, onDelete }: PostCardProps) {
  return <Card>...</Card>;
}

// ❌ BAD: No types, inline destructuring
function PostCard(props) {
  const post = props.post; // No type safety
}
```

### Error Handling in Components

```tsx
// ✅ GOOD: Use error boundaries + loading states
import { Suspense } from 'react';

async function PostListPage() {
  return (
    <Suspense fallback={<PostListSkeleton />}>
      <PostList />
    </Suspense>
  );
}
```

---

## Styling (Tailwind CSS v4)

### Setup

```css
/* globals.css */
@import "tailwindcss";

@theme {
  --color-background: #ffffff;
  --color-foreground: #0b1221;
  --color-border: #e5e7eb;
  --color-ring: #3b82f6;

  /* Brand colors */
  --color-primary: #2563eb;
  --color-primary-foreground: #ffffff;
  --color-secondary: #7c3aed;
  --color-muted: #f3f4f6;
  --color-muted-foreground: #6b7280;
  --color-accent: #f0f9ff;
  --color-destructive: #ef4444;
}

@theme .dark {
  --color-background: #0b1221;
  --color-foreground: #f3f4f6;
  --color-border: #374151;
  --color-muted: #1f2937;
  --color-muted-foreground: #9ca3af;
  --color-accent: #1e3a5f;
}

@layer base {
  * { @apply border-border; }
  body { @apply bg-background text-foreground; }
}
```

### Rules

1. **Utility-first**: Apply Tailwind classes in JSX
2. **No custom CSS files**: Unless absolutely necessary for complex animations
3. **Dark mode**: Use `dark:` variant, controlled by `next-themes` `.dark` class
4. **Tokens**: Define in `@theme` block, not `tailwind.config`
5. **Use `cn()`**: For conditional classNames

```tsx
import { cn } from '@/lib/utils';

function Badge({ variant }: { variant: 'default' | 'success' }) {
  return (
    <span className={cn(
      'rounded-full px-2 py-0.5 text-xs font-medium',
      variant === 'success' && 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
      variant === 'default' && 'bg-muted text-muted-foreground',
    )}>
      ...
    </span>
  );
}
```

---

## Backend / API Design

### Service Layer Pattern

```
Route Handler (route.ts)     →  Controller (parse request, return response)
         ↓
Service (*.service.ts)       →  Business logic (orchestration, validation)
         ↓
Database (Prisma)            →  Data access
```

### Example: Route Handler

```typescript
// app/api/upload/route.ts
import { uploadSchema } from '@/lib/validations/upload';
import { uploadService } from '@/features/posts/services/upload.service';

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get('file') as File;
  
  const validated = uploadSchema.parse({ type: file.type, size: file.size });
  const result = await uploadService.upload(file);
  
  return NextResponse.json(result, { status: 201 });
}
```

### Example: Service

```typescript
// features/posts/services/post.service.ts
import { db } from '@/lib/prisma';
import type { CreatePostInput } from '@/lib/validations/post';

export const postService = {
  async create(data: CreatePostInput) {
    return db.post.create({ data });
  },

  async getPublished(opts?: { page?: number; limit?: number }) {
    const page = opts?.page ?? 1;
    const limit = opts?.limit ?? 12;
    return db.post.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { publishedAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        tags: { include: { tag: true } },
        categories: { include: { category: true } },
      },
    });
  },
};
```

### Example: Server Action

```typescript
// features/posts/actions/createPost.ts
'use server';

import { revalidatePath } from 'next/cache';
import { createPostSchema } from '@/lib/validations/post';
import { postService } from '@/features/posts/services/post.service';

export async function createPost(formData: FormData) {
  const raw = Object.fromEntries(formData);
  const validated = createPostSchema.parse(raw);
  
  const post = await postService.create(validated);
  
  revalidatePath('/admin');
  revalidatePath('/');
  
  return post;
}
```

### Validation with Zod

```typescript
import { z } from 'zod';

export const createPostSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Invalid slug format'),
  content: z.any(), // TipTap JSON
  excerpt: z.string().max(300).optional(),
  status: z.enum(['DRAFT', 'PUBLISHED']).default('DRAFT'),
});

export type CreatePostInput = z.infer<typeof createPostSchema>;
```

**All inputs must be validated. No exceptions.**

---

## Prisma Conventions

### Model Rules
- Models are `PascalCase`: `model Post {}`
- Fields are `camelCase`: `readingTime`, `viewCount`
- Use `cuid()` for IDs
- Always include `createdAt` and `updatedAt`
- Junction tables use composite `@@id`

### Query Patterns

```typescript
// ✅ GOOD: Include relations explicitly
const post = await db.post.findUnique({
  where: { id },
  include: {
    tags: { include: { tag: true } },
    categories: { include: { category: true } },
  },
});

// ❌ BAD: Lazy loading (doesn't exist in Prisma)
const post = await db.post.findUnique({ where: { id } });
const tags = post.tags; // undefined — not loaded!
```

### Error Handling

```typescript
import { Prisma } from '@prisma/client';

try {
  await db.post.create({ data });
} catch (error) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      throw new Error('Slug already exists');
    }
  }
  throw error;
}
```

### After Schema Changes

```bash
npx prisma generate       # Regenerate client
npx prisma migrate dev    # Apply migration
npx tsc --noEmit          # Verify types
```

---

## Testing Conventions

### Vitest (Unit / Integration)

```
tests/
├── unit/
│   ├── services/
│   │   ├── post.service.test.ts
│   │   └── tag.service.test.ts
│   └── validations/
│       └── post.test.ts
└── e2e/
    ├── admin.spec.ts
    └── public.spec.ts
```

**Naming**: `*.test.ts` for Vitest, `*.spec.ts` for Playwright

### Vitest Example

```typescript
import { describe, it, expect } from 'vitest';
import { createPostSchema } from '@/lib/validations/post';

describe('createPostSchema', () => {
  it('rejects empty title', () => {
    const result = createPostSchema.safeParse({ title: '', slug: 'test' });
    expect(result.success).toBe(false);
  });

  it('validates slug format', () => {
    const result = createPostSchema.safeParse({ title: 'Test', slug: 'valid-slug' });
    expect(result.success).toBe(true);
  });
});
```

### Playwright (E2E)

```typescript
import { test, expect } from '@playwright/test';

test('admin can create a post', async ({ page }) => {
  await page.goto('/admin/posts/new');
  await page.fill('[data-testid="post-title"]', 'My Test Post');
  // ... editor interaction
  await page.click('[data-testid="save-draft"]');
  await expect(page).toHaveURL(/\/admin/);
});
```

---

## Error Handling Patterns

### Service Layer

```typescript
// Return null for not-found, throw for unexpected errors
async getBySlug(slug: string): Promise<Post | null> {
  return db.post.findUnique({ where: { slug } });
}
```

### Server Actions

```typescript
// Return error objects, don't throw
export async function createPost(data: FormData) {
  try {
    const validated = schema.parse(data);
    const post = await postService.create(validated);
    revalidatePath('/');
    return { success: true, data: post };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, errors: error.flatten().fieldErrors };
    }
    return { success: false, errors: { _form: ['Something went wrong'] } };
  }
}
```

### Route Handlers

```typescript
export async function POST(req: Request) {
  try {
    // ... logic
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error('[UPLOAD]', error);
    return NextResponse.json(
      { error: 'Upload failed' },
      { status: 500 },
    );
  }
}
```

---

## Recovery Protocol

If you break something:

```bash
# See what changed
git status
git diff

# Revert a specific file
git checkout -- path/to/file.tsx

# Save changes and revert
git stash

# Restore saved changes
git stash pop
```

---

## Quick Reference

| Command | When to Run |
|---------|-------------|
| `npx tsc --noEmit` | After every TS/TSX edit |
| `python scripts/vibe-verify.py` | Before handoff |
| `pnpm run lint` | Check code style |
| `pnpm run build` | Full production build |
| `npx prisma generate` | After schema changes |
| `npx prisma migrate dev` | Apply DB migrations |
| `pnpm run test` | Run Vitest unit tests |
| `pnpm run test:e2e` | Run Playwright E2E tests |

---

*Coding Guidelines • J-Star Blog • Session: orch-20260212-233000*
