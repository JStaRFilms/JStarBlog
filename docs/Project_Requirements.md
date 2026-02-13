# Project Requirements Document

> **J-Star Blog** — A Notion-Style Blog Platform

---

## Project Overview

**Name:** J-Star Blog
**Mission:** Build a full-stack Notion-style blog platform with a block-based rich text editor, admin dashboard, public blog view, and complete feature set — no feature left behind.
**Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui, TipTap v2, Prisma 5, SQLite (dev) / Neon PostgreSQL (prod), next-themes, nuqs, Shiki, Vitest, Playwright
**Package Manager:** pnpm
**Authentication:** None — admin is open access
**Deployment:** Local development only

---

## Functional Requirements

| FR ID | Feature | User Story | Status |
|:------|:--------|:-----------|:-------|
| FR-001 | Rich Text Editor | As an admin, I want a Notion-style block editor with slash commands, markdown shortcuts, and embeds, so that I can write rich content naturally. | MUS |
| FR-002 | Post Management | As an admin, I want to create, edit, delete, and manage blog posts with draft/publish workflow, so that I control what's live. | MUS |
| FR-003 | Public Blog | As a reader, I want to browse a clean blog listing and read individual posts with proper formatting, so that I can discover and consume content. | MUS |
| FR-004 | Search & Filter | As a reader, I want to search posts and filter by tags/categories, so that I can find relevant content quickly. | MUS |
| FR-005 | Media Upload | As an admin, I want to upload images and attach them to posts, so that I can enrich my content with media. | MUS |
| FR-006 | SEO & Metadata | As an admin, I want to set SEO titles, descriptions, slugs, and generate RSS feeds, so that my blog is discoverable. | MUS |
| FR-007 | Bonus Features | As a user, I want markdown import/export, code highlighting, TOC, embeds, analytics, social sharing, reading time, related posts, and keyboard shortcuts. | SHOULD |

---

## Database Schema

All content stored as TipTap JSON (re-renderable, migratable). Schema uses Prisma 5 conventions.

```prisma
model Post {
  id             String       @id @default(cuid())
  title          String
  slug           String       @unique
  content        Json         // TipTap JSON
  excerpt        String?
  coverImage     String?
  seoTitle       String?
  seoDescription String?
  status         PostStatus   @default(DRAFT)
  publishedAt    DateTime?
  readingTime    Int          @default(0)
  viewCount      Int          @default(0)
  createdAt      DateTime     @default(now())
  updatedAt      DateTime     @updatedAt
  tags           PostTag[]
  categories     PostCategory[]
}

model Tag {
  id        String    @id @default(cuid())
  name      String    @unique
  slug      String    @unique
  createdAt DateTime  @default(now())
  posts     PostTag[]
}

model Category {
  id          String         @id @default(cuid())
  name        String         @unique
  slug        String         @unique
  description String?
  createdAt   DateTime       @default(now())
  posts       PostCategory[]
}

model PostTag {
  post   Post   @relation(fields: [postId], references: [id], onDelete: Cascade)
  postId String
  tag    Tag    @relation(fields: [tagId], references: [id], onDelete: Cascade)
  tagId  String
  @@id([postId, tagId])
}

model PostCategory {
  post       Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
  postId     String
  category   Category @relation(fields: [categoryId], references: [id], onDelete: Cascade)
  categoryId String
  @@id([postId, categoryId])
}

enum PostStatus {
  DRAFT
  PUBLISHED
}
```

### Model Relationships

```mermaid
erDiagram
    Post ||--o{ PostTag : "has"
    Post ||--o{ PostCategory : "has"
    Tag ||--o{ PostTag : "tagged"
    Category ||--o{ PostCategory : "categorized"
    PostTag }o--|| Post : "belongs to"
    PostTag }o--|| Tag : "belongs to"
    PostCategory }o--|| Post : "belongs to"
    PostCategory }o--|| Category : "belongs to"
```

---

## API Design

### Server Actions (Mutations)

| Action | Location | Input | Output |
|:-------|:---------|:------|:-------|
| `createPost` | `features/posts/actions/` | `CreatePostInput` (Zod) | `Post` |
| `updatePost` | `features/posts/actions/` | `UpdatePostInput` (Zod) | `Post` |
| `deletePost` | `features/posts/actions/` | `{ id: string }` | `void` |
| `publishPost` | `features/posts/actions/` | `{ id: string }` | `Post` |
| `unpublishPost` | `features/posts/actions/` | `{ id: string }` | `Post` |
| `createTag` | `features/tags/actions/` | `CreateTagInput` | `Tag` |
| `updateTag` | `features/tags/actions/` | `UpdateTagInput` | `Tag` |
| `deleteTag` | `features/tags/actions/` | `{ id: string }` | `void` |
| `createCategory` | `features/categories/actions/` | `CreateCategoryInput` | `Category` |
| `updateCategory` | `features/categories/actions/` | `UpdateCategoryInput` | `Category` |
| `deleteCategory` | `features/categories/actions/` | `{ id: string }` | `void` |
| `uploadImage` | `features/posts/actions/` | `FormData` | `{ url: string }` |

### Route Handlers (Reads / Special)

| Method | Endpoint | Description |
|:-------|:---------|:------------|
| GET | `/api/posts/[id]/views` | Increment view count (fire-and-forget) |
| POST | `/api/upload` | Image upload handler |
| GET | `/api/feed` | RSS feed (XML) |

### Service Layer (Business Logic)

All business logic lives in `*.service.ts` files. Route handlers and server actions are thin controllers.

| Service | Location | Responsibilities |
|:--------|:---------|:-----------------|
| `postService` | `features/posts/post.service.ts` | CRUD, publish/unpublish, search, pagination, reading time calc |
| `tagService` | `features/tags/tag.service.ts` | CRUD, post-tag relations |
| `categoryService` | `features/categories/category.service.ts` | CRUD, post-category relations |
| `uploadService` | `features/posts/upload.service.ts` | File validation, storage, URL generation |

---

## Component Hierarchy

### Admin Views

```
AdminLayout
├── AdminSidebar (navigation)
├── AdminHeader (title, actions)
└── [Page Content]
    ├── DashboardPage
    │   ├── StatsCards (post count, draft count, etc.)
    │   └── RecentPostsList
    ├── PostListPage
    │   ├── PostFilters (status, search)
    │   └── PostTable (title, status, date, actions)
    ├── PostEditorPage
    │   ├── PostMetadataForm (title, slug, excerpt, SEO)
    │   ├── TipTapEditor
    │   │   ├── EditorToolbar
    │   │   ├── BubbleMenu
    │   │   ├── SlashCommandMenu
    │   │   └── EditorContent
    │   ├── CoverImageUpload
    │   ├── TagSelector (multi-select)
    │   └── CategorySelector (multi-select)
    ├── TagManagementPage
    │   ├── TagForm (create/edit)
    │   └── TagList
    └── CategoryManagementPage
        ├── CategoryForm (create/edit)
        └── CategoryList
```

### Public Views

```
PublicLayout
├── PublicHeader (nav, theme toggle, search)
├── [Page Content]
│   ├── BlogListingPage
│   │   ├── FeaturedPost (hero card)
│   │   ├── PostGrid / PostList
│   │   │   └── PostCard (title, excerpt, tags, date, reading time)
│   │   └── Pagination
│   ├── PostPage
│   │   ├── PostHeader (title, meta, cover image)
│   │   ├── TableOfContents (sidebar)
│   │   ├── PostContent (rendered TipTap JSON)
│   │   ├── ShareButtons
│   │   └── RelatedPosts
│   ├── TagPage (posts filtered by tag)
│   ├── CategoryPage (posts filtered by category)
│   └── SearchResultsPage
└── PublicFooter
```

---

## Folder Structure

```
src/
├── app/
│   ├── (public)/                     # Public blog (route group)
│   │   ├── page.tsx                  # Blog listing
│   │   ├── [slug]/page.tsx           # Individual post
│   │   ├── tags/[slug]/page.tsx      # Posts by tag
│   │   ├── categories/[slug]/page.tsx
│   │   └── layout.tsx
│   ├── admin/                        # Admin dashboard
│   │   ├── page.tsx                  # Dashboard / post list
│   │   ├── posts/new/page.tsx        # Create post
│   │   ├── posts/[id]/edit/page.tsx  # Edit post
│   │   ├── tags/page.tsx
│   │   ├── categories/page.tsx
│   │   └── layout.tsx
│   ├── api/
│   │   ├── posts/[id]/views/route.ts
│   │   ├── upload/route.ts
│   │   └── feed/route.ts
│   ├── layout.tsx
│   └── globals.css
├── features/
│   ├── editor/
│   │   ├── components/               # EditorContent, Toolbar, BubbleMenu, SlashMenu
│   │   ├── extensions/               # Custom TipTap extensions
│   │   └── hooks/
│   ├── posts/
│   │   ├── components/               # PostCard, PostList, PostForm, PostTable
│   │   ├── services/post.service.ts
│   │   └── actions/                  # Server Actions
│   ├── tags/
│   │   ├── components/
│   │   ├── services/tag.service.ts
│   │   └── actions/
│   ├── categories/
│   │   ├── components/
│   │   ├── services/category.service.ts
│   │   └── actions/
│   └── search/
│       ├── components/
│       └── hooks/
├── components/
│   ├── ui/                           # shadcn/ui components
│   └── layout/                       # Navbar, Sidebar, Footer
├── lib/
│   ├── prisma.ts
│   ├── utils.ts
│   └── validations/                  # Zod schemas
└── types/
```

---

## Non-Functional Requirements

### Performance
- Pages should load in < 2s on 3G connection
- Use Next.js ISR/SSG for public pages where possible
- Lazy-load heavy components (editor, embeds)
- Optimistic updates for admin actions

### Accessibility
- All interactive elements keyboard-accessible
- Proper ARIA labels on editor controls
- Color contrast ratio ≥ 4.5:1
- Screen reader-friendly post content

### SEO
- Dynamic `<title>` and `<meta description>` on all public pages
- Open Graph and Twitter Card meta tags
- Canonical URLs
- Structured data (JSON-LD) for blog posts
- Clean, slug-based URLs
- RSS feed at `/api/feed`
- Sitemap generation (future)

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Editor usable on tablet+
- Public blog readable on all devices

### Dark/Light Mode
- System preference detection
- Manual toggle
- Persistent preference (localStorage via next-themes)
- No flash of unstyled content (FOUC)

---

## Validation Schemas (Zod)

All inputs validated at the boundary. Schemas live in `lib/validations/`.

```typescript
// lib/validations/post.ts
export const createPostSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  content: z.any(), // TipTap JSON
  excerpt: z.string().max(300).optional(),
  coverImage: z.string().url().optional(),
  seoTitle: z.string().max(60).optional(),
  seoDescription: z.string().max(160).optional(),
  status: z.enum(['DRAFT', 'PUBLISHED']).default('DRAFT'),
  tagIds: z.array(z.string()).optional(),
  categoryIds: z.array(z.string()).optional(),
});

// lib/validations/tag.ts
export const createTagSchema = z.object({
  name: z.string().min(1).max(50),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
});

// lib/validations/category.ts
export const createCategorySchema = z.object({
  name: z.string().min(1).max(50),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().max(200).optional(),
});
```

---

## Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Content storage | TipTap JSON in DB | Re-renderable, editor-compatible, migratable |
| API pattern | Server Actions + Route Handlers | Type-safe mutations, lightweight reads |
| Editor | TipTap v2 | Best extension ecosystem, native JSON, markdown support |
| Code highlighting | Shiki | Server-rendered, better themes, Next.js native |
| URL state | nuqs | Type-safe search params for filters |
| Image storage | Local `public/uploads/` | Dev-first, swap to Vercel Blob for prod |
| No auth | Admin is open access | Per spec — focus on blog functionality |

---

*Generated by /mode-architect • Session: orch-20260212-233000*
