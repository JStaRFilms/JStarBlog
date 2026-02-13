# FR-002: Post Management (CRUD, Drafts, Publishing)

## Overview

Full post lifecycle management — create, read, update, delete posts with a draft/publish workflow. Includes post list with filtering, inline status changes, and auto-save.

## User Story

As an admin, I want to create, edit, delete, and manage blog posts with a draft/publish workflow, so that I control what content is live on my blog.

---

## Core Components

### Admin Post List Page (`/admin`)
- Table view: title, status badge, categories, created date, actions
- Filter by status (All / Draft / Published)
- Search by title
- Bulk actions (delete selected)
- "New Post" CTA button

### Post Editor Page (`/admin/posts/new` and `/admin/posts/[id]/edit`)
- Post metadata form (title, slug, excerpt, cover image, SEO fields)
- TipTap editor (FR-001)
- Tag selector (multi-select combobox)
- Category selector (multi-select combobox)
- Sidebar with: status toggle, publish date, preview link
- Auto-slug generation from title

### Post Preview
- Real-time preview as you write (editor IS the preview)
- "View as published" link opens public URL in new tab

---

## Data Flow

### Create Post
```
PostEditorPage → form data + editor JSON
       ↓
Server Action: createPost(CreatePostInput)
       ↓
postService.create(data) → Prisma create
       ↓
Revalidate /admin, /(public)
       ↓
Redirect to /admin/posts/[id]/edit
```

### Update Post
```
PostEditorPage → changed fields + editor JSON
       ↓
Server Action: updatePost(UpdatePostInput)
       ↓
postService.update(id, data) → Prisma update
       ↓
Revalidate paths
```

### Publish/Unpublish
```
Toggle button → Server Action: publishPost / unpublishPost
       ↓
postService.publish(id) → set status=PUBLISHED, publishedAt=now()
postService.unpublish(id) → set status=DRAFT, publishedAt=null
       ↓
Revalidate paths
```

### Delete Post
```
Delete button → confirmation dialog → Server Action: deletePost
       ↓
postService.delete(id) → Prisma delete (cascades PostTag, PostCategory)
       ↓
Revalidate paths, redirect to /admin
```

---

## Service Layer

```typescript
// features/posts/post.service.ts
export const postService = {
  async getAll(filters?: PostFilters): Promise<Post[]>,
  async getById(id: string): Promise<Post | null>,
  async getBySlug(slug: string): Promise<Post | null>,
  async create(data: CreatePostInput): Promise<Post>,
  async update(id: string, data: UpdatePostInput): Promise<Post>,
  async delete(id: string): Promise<void>,
  async publish(id: string): Promise<Post>,
  async unpublish(id: string): Promise<Post>,
  async calculateReadingTime(content: TipTapJSON): number,
};
```

---

## Slug Generation

- Auto-generate from title: `"My First Post"` → `"my-first-post"`
- Allow manual override
- Validate uniqueness on save
- Regex: `/^[a-z0-9]+(?:-[a-z0-9]+)*$/`

---

## Acceptance Criteria

- [ ] Admin can create a new post with title, content, and metadata
- [ ] Admin can edit an existing post
- [ ] Admin can delete a post (with confirmation dialog)
- [ ] Draft posts are not visible on the public blog
- [ ] Published posts appear on the public blog
- [ ] Admin can toggle between Draft and Published status
- [ ] Slug is auto-generated from title
- [ ] Slug can be manually overridden
- [ ] Slug uniqueness is enforced
- [ ] Post list shows all posts with status badges
- [ ] Post list can be filtered by status
- [ ] Post list can be searched by title
- [ ] Cover image can be set on a post
- [ ] Tags and categories can be assigned to a post
- [ ] `publishedAt` is set when publishing, cleared when unpublishing
- [ ] Reading time is calculated on save
- [ ] Deleting a post cascades to PostTag and PostCategory

---

*Feature Requirement • FR-002 • MUS*
