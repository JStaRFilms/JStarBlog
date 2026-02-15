# Master Plan: J-Star Blog — Notion-Style Blog Platform

**Session ID:** orch-20260212-233000
**Created:** 2026-02-12T23:30:00+01:00
**Status:** Complete ✅

---

## Overview

Build a **Notion-style blog platform** from scratch — a full-stack Next.js application with a block-based rich text editor (TipTap v2), admin dashboard, public blog view, and every nice-to-have feature from the spec. No feature left behind, no sub-par solutions.

---

## Architecture Decisions

> [!IMPORTANT]
> These are my recommended solutions. See **User Review Required** section for alternatives discussed vs the prompt.

| Decision | Choice | Rationale |
|----------|--------|-----------|
| **Framework** | Next.js 15 (App Router) | Your standard stack. RSC-first, Server Actions for mutations |
| **Rich Text Editor** | TipTap v2 | Most extensible block-based editor. Notion-style slash commands, markdown, embeds, code blocks all via extensions |
| **Content Storage** | TipTap JSON in DB | Enables re-rendering, editor undo/redo, content migration. Render HTML on-demand |
| **ORM** | Prisma 5 | As required. PostgreSQL (local & prod) |
| **Component Library** | shadcn/ui | Tailwind-native, customizable, composable |
| **Code Highlighting** | Shiki | Server-rendered, better themes than highlight.js, Next.js native support |
| **Theme** | next-themes | Industry standard for Next.js dark/light mode |
| **URL State** | nuqs | Type-safe URL params for search/filters |
| **Image Upload** | Local `public/uploads/` (dev) | Recommend Vercel Blob or Uploadthing for prod |
| **Testing** | Vitest + Playwright | Unit/integration + E2E |
| **Package Manager** | pnpm | As required |
| **Styling** | Tailwind CSS v4 | Your standard |
| **AI/LLM** | OpenRouter → `arcee-ai/trinity-large-preview:free` | User preference. AI excerpt gen, SEO gen, writing assist |

---

## User Review Required

> [!WARNING]
> **Editor Choice: TipTap v2 vs Novel vs Others**
> 
> The prompt suggests TipTap, Slate, Quill, or custom. My recommendation is **TipTap v2** because:
> - Best extension ecosystem (code blocks, embeds, tables, slash commands)
> - Native JSON content format (perfect for DB storage)
> - Markdown import/export via extension
> - Active maintenance and community
> - Novel (Notion-clone editor) is TipTap-based but less customizable
> 
> **If you prefer Novel for faster Notion-clone feel, let me know.**

> [!WARNING]
> **API Strategy: Server Actions vs tRPC vs REST**
> 
> I recommend **Server Actions** for mutations + **Route Handlers** for complex reads (search, RSS feed, analytics). This avoids the overhead of tRPC for a blog-scale project while staying fully type-safe.
> 
> **If you want tRPC for end-to-end type safety, let me know.**

> [!IMPORTANT]
> **All "Nice-to-Have" Features Will Be Implemented**
> 
> Per your request, I'm planning for ALL bonus features:
> ✅ Markdown import/export, ✅ Code syntax highlighting (Shiki), ✅ TOC auto-generation, ✅ Embeds (YouTube, Twitter, CodePen), ✅ Blog analytics/view counts, ✅ RSS feed, ✅ Social sharing, ✅ Reading time estimation, ✅ Related posts, ✅ Keyboard shortcuts

---

## Database Schema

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

---

## Folder Structure

```
src/
├── app/
│   ├── (public)/                 # Public blog (route group)
│   │   ├── page.tsx              # Blog listing
│   │   ├── [slug]/page.tsx       # Individual post
│   │   ├── tags/[slug]/page.tsx  # Posts by tag
│   │   ├── categories/[slug]/page.tsx
│   │   └── layout.tsx
│   ├── admin/                    # Admin dashboard
│   │   ├── page.tsx              # Post list/dashboard
│   │   ├── posts/new/page.tsx    # Create post
│   │   ├── posts/[id]/edit/page.tsx
│   │   ├── tags/page.tsx
│   │   ├── categories/page.tsx
│   │   └── layout.tsx
│   ├── api/
│   │   ├── posts/[id]/views/route.ts  # View count increment
│   │   ├── upload/route.ts            # Image upload
│   │   └── feed/route.ts              # RSS feed
│   ├── layout.tsx
│   └── globals.css
├── features/
│   ├── editor/                   # TipTap editor feature
│   │   ├── components/           # EditorContent, Toolbar, BubbleMenu
│   │   ├── extensions/           # Custom TipTap extensions
│   │   └── hooks/
│   ├── posts/
│   │   ├── components/           # PostCard, PostList, PostForm
│   │   ├── services/             # post.service.ts (Prisma CRUD)
│   │   └── actions/              # Server Actions
│   ├── tags/
│   ├── categories/
│   └── search/
├── components/ui/                # shadcn/ui components
├── lib/
│   ├── prisma.ts
│   ├── utils.ts
│   └── validations/              # Zod schemas
└── types/
```

---

## Task Breakdown (6 Phases, 20 Tasks)

### Phase 1: Genesis (Planning & Architecture)
| # | Task | Mode | Dependencies |
|---|------|------|-------------|
| 01 | PRD + Project Requirements | `/mode-architect` | None |
| 02 | Coding Guidelines | `/mode-architect` | 01 |

### Phase 2: Foundation
| # | Task | Mode | Dependencies |
|---|------|------|-------------|
| 03 | Scaffold Next.js + Prisma + DB Migrations | `/mode-code` | 01, 02 |
| 04 | Design System (shadcn/ui, theme, layouts) | `/mode-code` | 03 |

### Phase 3: Core Admin Features
| # | Task | Mode | Dependencies |
|---|------|------|-------------|
| 05 | Service Layer (post, tag, category CRUD) | `/mode-code` | 03 |
| 06 | Rich Text Editor (TipTap setup + extensions) | `/mode-code` | 04 |
| 07 | Admin Post Management (list, create, edit, delete) | `/mode-code` | 05, 06 |
| 08 | Image Upload System | `/mode-code` | 05 |
| 09 | Tag & Category Management Pages | `/mode-code` | 05 |
| 10 | Draft/Publish Workflow + SEO Metadata | `/mode-code` | 07 |

### Phase 4: Public Blog
| # | Task | Mode | Dependencies |
|---|------|------|-------------|
| 11 | Public Blog Listing Page | `/mode-code` | 05, 04 |
| 12 | Individual Post Page (render TipTap JSON) | `/mode-code` | 11 |
| 13 | Search & Filter Functionality | `/mode-code` | 11 |
| 14 | Tag & Category Filter Pages | `/mode-code` | 11 |

### Phase 5: Nice-to-Have Features
| # | Task | Mode | Dependencies |
|---|------|------|-------------|
| 15 | Markdown Import/Export + Code Syntax Highlighting | `/mode-code` | 06, 12 |
| 16 | Embeds + TOC Auto-Generation | `/mode-code` | 06, 12 |
| 17 | Analytics, Reading Time, Related Posts | `/mode-code` | 12 |
| 18 | RSS Feed + Social Sharing + Keyboard Shortcuts | `/mode-code` | 12 |

### Phase 6: Quality & Documentation
| # | Task | Mode | Dependencies |
|---|------|------|-------------|
| 19 | Testing Suite (Vitest + Playwright) | `/mode-code` | All above |
| 20 | Documentation + Code Review + Final Polish | `/mode-review` | 19 |

---

## Dependency Graph

```
Phase 1:  01 (PRD) ──► 02 (Guidelines)
              │
Phase 2:      ▼
          03 (Scaffold) ──► 04 (Design System)
              │                  │
Phase 3:      ▼                  ▼
          05 (Services) ◄── 06 (Editor)
           │  │  │              │
           │  │  └──► 09 (Tags/Cat Pages)
           │  │
           │  └──► 08 (Image Upload)
           │
           ▼
          07 (Admin Posts) ──► 10 (Draft/Publish + SEO)
              │
Phase 4:      ▼
          11 (Blog List) ──► 12 (Post Page)
              │                │
              ├──► 13 (Search) │
              └──► 14 (Filter) │
                               │
Phase 5:                       ▼
          15 (MD + Code) ◄─────┤
          16 (Embeds + TOC)◄───┤
          17 (Analytics etc)◄──┤
          18 (RSS + Sharing)◄──┘
                               │
Phase 6:                       ▼
          19 (Testing) ──► 20 (Docs + Review)
```

---

## Verification Plan

### Automated Tests
- **Vitest**: Unit tests for services (CRUD), validation schemas, utility functions
- **Playwright**: E2E tests for admin flow (create/edit/delete post), public view (listing, reading, search), editor functionality
- **TypeScript**: `npx tsc --noEmit` after every code change
- **Build**: `pnpm build` must pass with zero errors

### Manual Verification
- Admin: Create post → Preview → Publish → Verify on public view
- Editor: Test slash commands, markdown shortcuts, image upload, embeds
- Theme: Toggle dark/light in both admin and public views
- Responsive: Test on mobile viewport sizes
- RSS: Verify feed at `/api/feed`
- SEO: Check meta tags on public pages

---

## Notes

- No authentication required per spec — admin is open
- Local development only — no deployment needed
- All content stored as TipTap JSON, rendered to HTML via TipTap's `generateHTML()`
- Seed data will be created for demo purposes

---

## Progress
- [x] Phase 1: Planning ✅
- [x] Phase 2: Foundation ✅
- [x] Phase 3: Core Admin Features ✅
- [x] Phase 4: Public Blog ✅
- [x] Phase 5: Nice-to-Have Features ✅
- [x] Phase 6: Quality & Documentation ✅

### Completed Tasks
| # | Task | Status | Result |
|---|------|--------|--------|
| 01 | PRD + Project Requirements | ✅ Complete | `completed/01_prd_and_requirements.task.md` |
| 02 | Coding Guidelines | ✅ Complete | `completed/02_coding_guidelines.task.md` |
| 03 | Scaffold Next.js + Prisma + DB | ✅ Complete | `completed/03_scaffold_and_db.result.md` |
| 04 | Design System (shadcn/ui, theme, layouts) | ✅ Complete | `completed/04_design_system.result.md` |
| 05 | Service Layer (CRUD Operations) | ✅ Complete | `completed/05_service_layer.result.md` |
| 06 | Rich Text Editor (TipTap v2) | ✅ Complete | `completed/06_rich_text_editor.result.md` |
| 07 | Admin Post Management | ✅ Complete | `completed/07_admin_post_management.result.md` |
| 08 | Image Upload System | ✅ Complete | `completed/08_image_upload.result.md` |
| 09 | Tag & Category Management | ✅ Complete | `completed/09_tag_category_management.result.md` |
| 10 | Public Blog Pages | ✅ Complete | `completed/10_public_blog_pages.result.md` |
| 11 | Search & Filters | ✅ Complete | `completed/11_search_and_filters.result.md` |
| 12 | Markdown, Code, Embeds, TOC | ✅ Complete | `completed/12_markdown_code_embeds_toc.result.md` |
| 13 | Analytics, Reading Time, Related Posts, AI | ✅ Complete | `completed/13_analytics_ai_features.result.md` |
| 14 | RSS, Sharing, Shortcuts | ✅ Complete | `completed/14_rss_sharing_shortcuts.result.md` |
| 15 | Testing Suite (Vitest + Playwright) | ✅ Complete | `completed/15_testing_suite.result.md` |
| 16 | Documentation, Code Review, Final Polish | ✅ Complete | `completed/16_docs_review_polish.result.md` |

---

*Generated by /mode-orchestrator • Session: orch-20260212-233000*
