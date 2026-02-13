# FR-003: Public Blog

## Overview

Public-facing blog with a clean listing page, individual post pages with proper TipTap JSON rendering, responsive design, dark/light mode, and SEO-friendly URLs.

## User Story

As a reader, I want to browse a clean blog listing and read individual posts with proper formatting, so that I can discover and consume content.

---

## Pages

### Blog Listing (`/(public)/page.tsx`)
- Hero / featured post card (latest published post)
- Post grid with `PostCard` components
- Each card: title, excerpt, cover image, tags, date, reading time
- Pagination (cursor-based or offset)
- Responsive: 1 column mobile, 2 columns tablet, 3 columns desktop

### Individual Post (`/(public)/[slug]/page.tsx`)
- Post header: title, published date, reading time, tags, categories
- Cover image (full-width)
- Rendered TipTap JSON content (via `generateHTML()`)
- Table of contents sidebar (optional, FR-007)
- Share buttons (FR-007)
- Related posts section (FR-007)
- View count increment on page load

### Tag Filtered Page (`/(public)/tags/[slug]/page.tsx`)
- Tag name header
- Filtered post grid (same layout as listing)

### Category Filtered Page (`/(public)/categories/[slug]/page.tsx`)
- Category name + description header
- Filtered post grid

---

## Content Rendering

TipTap JSON → HTML conversion for public display:

```typescript
import { generateHTML } from '@tiptap/html';
import StarterKit from '@tiptap/starter-kit';
// ... all extensions used in editor

function renderPostContent(content: JSONContent): string {
  return generateHTML(content, [
    StarterKit,
    // Must include ALL extensions used in editor
  ]);
}
```

The rendered HTML is styled via Tailwind's `prose` / `prose-invert` classes.

---

## Layout

```
PublicLayout
├── PublicHeader
│   ├── Logo / Site Title
│   ├── Navigation (Home, Tags, Categories)
│   ├── Search trigger
│   └── ThemeToggle (dark/light)
├── [Page Content]
└── PublicFooter
    ├── Copyright
    ├── RSS link
    └── Social links
```

---

## Data Fetching

All pages are **Server Components**. Data fetched directly via service layer:

```typescript
// (public)/page.tsx
export default async function BlogListingPage() {
  const posts = await postService.getPublished({ page: 1, limit: 12 });
  return <PostGrid posts={posts} />;
}

// (public)/[slug]/page.tsx
export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await postService.getBySlug(params.slug);
  if (!post || post.status !== 'PUBLISHED') notFound();
  return <PostView post={post} />;
}
```

---

## Metadata / SEO

Each public page generates dynamic metadata:

```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const post = await postService.getBySlug(params.slug);
  return {
    title: post?.seoTitle || post?.title,
    description: post?.seoDescription || post?.excerpt,
    openGraph: {
      title: post?.title,
      description: post?.excerpt,
      images: post?.coverImage ? [post.coverImage] : [],
    },
  };
}
```

---

## Acceptance Criteria

- [ ] Blog listing page shows published posts in a grid
- [ ] Post cards display title, excerpt, cover image, tags, date, reading time
- [ ] Clicking a post card navigates to `/{slug}`
- [ ] Individual post page renders TipTap JSON content correctly
- [ ] Post page shows title, date, reading time, tags, categories
- [ ] Cover image displays on post page
- [ ] Code blocks render with Shiki syntax highlighting
- [ ] Tag filter page shows posts tagged with that tag
- [ ] Category filter page shows posts in that category
- [ ] Pagination works on listing page
- [ ] Pages are responsive (mobile, tablet, desktop)
- [ ] Dark/light mode works on all public pages
- [ ] Draft posts return 404 on public routes
- [ ] View count increments on post page load
- [ ] SEO metadata is generated for each page
- [ ] All public pages are Server Components (no `'use client'`)

---

*Feature Requirement • FR-003 • MUS*
