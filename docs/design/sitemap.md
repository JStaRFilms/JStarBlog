# Visual Sitemap — J-Star Blog

> **Design Concept: "Creative Constellation"**
> A dark, cinematic blog where John's passions — Rubik's cube, saxophone, code, filmmaking — orbit as animated icons around the content.

---

## Public Pages

| Page | Route | Purpose | Key Components |
|:-----|:------|:--------|:---------------|
| Home | `/` | Blog listing with hero | Animated Hero (floating passion icons), Featured Post, Post Grid, Search Bar |
| Post | `/[slug]` | Individual post view | Cover Image, Post Header, TOC Sidebar, Rendered Content, Share Buttons, Related Posts |
| Tag Filter | `/tags/[slug]` | Posts by tag | Tag Header, Filtered Post Grid, Tag Cloud |
| Category Filter | `/categories/[slug]` | Posts by category | Category Header, Filtered Post Grid |
| Search | `/search` | Search results | Search Input, Results Grid, Filters |

## Admin Pages

| Page | Route | Purpose | Key Components |
|:-----|:------|:--------|:---------------|
| Dashboard | `/admin` | Stats overview | Stats Cards, Recent Posts List, Quick Actions |
| New Post | `/admin/posts/new` | Create post | TipTap Editor, Metadata Form, Cover Upload, Tag/Category Selectors |
| Edit Post | `/admin/posts/[id]/edit` | Edit post | Same as New Post, pre-filled |
| Tags | `/admin/tags` | Manage tags | Tag List, Create/Edit Form |
| Categories | `/admin/categories` | Manage categories | Category List, Create/Edit Form |

## Shared Components

| Component | Usage | Notes |
|:----------|:------|:------|
| PublicHeader | All public pages | Nav, theme toggle, search, animated logo |
| PublicFooter | All public pages | Links, social, animated passion icons |
| AdminSidebar | All admin pages | Navigation, collapse state |
| AdminHeader | All admin pages | Page title, actions |
| PostCard | Home, Tag, Category, Search | Glassmorphism card with hover reveal |
| ThemeToggle | Global | Dark/light mode switch |
