# FR-007: Bonus Features

## Overview

All nice-to-have features consolidated into a single FR. Each is a self-contained enhancement that builds on the core platform.

## User Story

As a user, I want markdown import/export, code highlighting, table of contents, embeds, analytics, social sharing, reading time, related posts, and keyboard shortcuts, so that the blog feels polished and feature-complete.

---

## Feature Breakdown

### 1. Markdown Import/Export

**Import:** Paste or upload `.md` file → parse to TipTap JSON → load into editor.
**Export:** Convert TipTap JSON → Markdown string → download as `.md` file.

```typescript
// Use @tiptap/pm and a markdown serializer
import { generateJSON } from '@tiptap/html';
import markdownit from 'markdown-it';

function importMarkdown(md: string): JSONContent {
  const html = markdownit().render(md);
  return generateJSON(html, extensions);
}
```

### 2. Code Syntax Highlighting (Shiki)

Server-side code highlighting via Shiki for public post rendering.

- Languages: JavaScript, TypeScript, Python, Rust, Go, HTML, CSS, JSON, Bash, SQL
- Themes: `github-dark`, `github-light` (matched to dark/light mode)
- Applied during `generateHTML()` for public pages

### 3. Table of Contents Auto-Generation

Extract headings from TipTap JSON → generate TOC sidebar on post pages.

```typescript
function extractTOC(content: JSONContent): TOCItem[] {
  const headings = content.content?.filter(
    node => node.type === 'heading'
  ) || [];
  
  return headings.map(h => ({
    level: h.attrs?.level || 1,
    text: h.content?.[0]?.text || '',
    id: slugify(h.content?.[0]?.text || ''),
  }));
}
```

- Sticky sidebar on desktop
- Collapsible on mobile
- Active heading highlighted on scroll (Intersection Observer)

### 4. Embeds (YouTube, Twitter, CodePen)

TipTap extensions for embedding third-party content:

| Platform | Extension | Input |
|----------|-----------|-------|
| YouTube | `@tiptap/extension-youtube` | YouTube URL |
| Twitter/X | Custom iframe extension | Tweet URL |
| CodePen | Custom iframe extension | Pen URL |

Inserted via slash command or toolbar button. Rendered as responsive iframes.

### 5. Blog Analytics / View Counts

- Increment `Post.viewCount` on each public page visit
- Fire-and-forget API call (don't block rendering)
- Display on admin dashboard and post list
- Optional: show on public post page

```typescript
// Client-side fire-and-forget
useEffect(() => {
  fetch(`/api/posts/${postId}/views`, { method: 'POST' });
}, [postId]);
```

### 6. Social Sharing Buttons

Share buttons on public post pages:
- Copy link
- Twitter/X
- LinkedIn
- Facebook

```typescript
const shareUrl = `${siteUrl}/${post.slug}`;
const shareText = post.title;

// Twitter: https://twitter.com/intent/tweet?url=...&text=...
// LinkedIn: https://www.linkedin.com/sharing/share-offsite/?url=...
// Facebook: https://www.facebook.com/sharer/sharer.php?u=...
```

### 7. Reading Time Estimation

Calculate on post save, store in `Post.readingTime`:

```typescript
function calculateReadingTime(content: JSONContent): number {
  const text = extractText(content); // Flatten TipTap JSON to plain text
  const words = text.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200)); // 200 WPM average
}
```

### 8. Related Posts

Show 2-3 related posts at the bottom of each post page. Related = shared tags/categories.

```typescript
async function getRelatedPosts(postId: string, limit = 3): Promise<Post[]> {
  const post = await db.post.findUnique({
    where: { id: postId },
    include: { tags: true, categories: true },
  });
  
  const tagIds = post.tags.map(t => t.tagId);
  const catIds = post.categories.map(c => c.categoryId);
  
  return db.post.findMany({
    where: {
      id: { not: postId },
      status: 'PUBLISHED',
      OR: [
        { tags: { some: { tagId: { in: tagIds } } } },
        { categories: { some: { categoryId: { in: catIds } } } },
      ],
    },
    orderBy: { publishedAt: 'desc' },
    take: limit,
  });
}
```

### 9. Keyboard Shortcuts

Notion-style shortcuts in the editor:

| Shortcut | Action |
|----------|--------|
| `Cmd/Ctrl + B` | Bold |
| `Cmd/Ctrl + I` | Italic |
| `Cmd/Ctrl + U` | Underline |
| `Cmd/Ctrl + Shift + X` | Strikethrough |
| `Cmd/Ctrl + E` | Code |
| `Cmd/Ctrl + K` | Link |
| `Cmd/Ctrl + Shift + H` | Highlight |
| `Cmd/Ctrl + S` | Save post |
| `/` | Open slash command menu |
| `Cmd/Ctrl + Z` | Undo |
| `Cmd/Ctrl + Shift + Z` | Redo |

---

## Acceptance Criteria

### Markdown Import/Export
- [ ] Admin can import a `.md` file into the editor
- [ ] Admin can export editor content as a `.md` file

### Code Highlighting
- [ ] Code blocks render with Shiki syntax highlighting on public pages
- [ ] Highlighting respects light/dark theme

### Table of Contents
- [ ] TOC auto-generates from post headings
- [ ] TOC appears as sticky sidebar on desktop
- [ ] Active heading is highlighted on scroll

### Embeds
- [ ] YouTube URLs render as embedded players
- [ ] Embeds are responsive (16:9 aspect ratio)
- [ ] Embeds can be inserted via slash command

### Analytics
- [ ] View count increments on post page visit
- [ ] View count displayed in admin post list

### Social Sharing
- [ ] Share buttons appear on post pages (copy, Twitter, LinkedIn, Facebook)
- [ ] Share links include correct URL and title

### Reading Time
- [ ] Reading time calculated on save
- [ ] Reading time displayed on post cards and post pages

### Related Posts
- [ ] 2-3 related posts shown at bottom of post pages
- [ ] Related posts share tags or categories with current post

### Keyboard Shortcuts
- [ ] All listed shortcuts work in the editor
- [ ] `Cmd/Ctrl + S` triggers save

---

*Feature Requirement • FR-007 • SHOULD*
