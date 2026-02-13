# FR-005: Media Upload

## Overview

Image upload system for blog post cover images and inline editor images. Files stored locally in `public/uploads/` for development.

## User Story

As an admin, I want to upload images and attach them to posts, so that I can enrich my content with media.

---

## Upload Flow

### Cover Image Upload
```
Admin selects file → client-side validation
       ↓
FormData POST to /api/upload
       ↓
uploadService.upload(file) → validates, saves to /public/uploads/
       ↓
Returns { url: "/uploads/filename.webp" }
       ↓
URL stored in Post.coverImage field
```

### Inline Editor Image
```
User clicks image in toolbar or slash command
       ↓
File picker opens → file selected
       ↓
Same upload flow as cover image
       ↓
Image URL inserted into TipTap editor as Image node
```

---

## Route Handler

```typescript
// app/api/upload/route.ts
export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get('file') as File;
  
  const validated = uploadSchema.parse({
    file,
    size: file.size,
    type: file.type,
  });
  
  const result = await uploadService.upload(validated);
  return NextResponse.json(result, { status: 201 });
}
```

---

## Upload Service

```typescript
// features/posts/upload.service.ts
export const uploadService = {
  async upload(file: File): Promise<{ url: string }> {
    // 1. Validate file type and size
    // 2. Generate unique filename (cuid + original extension)
    // 3. Write to /public/uploads/
    // 4. Return public URL
  },
};
```

---

## Validation

```typescript
// lib/validations/upload.ts
export const uploadSchema = z.object({
  type: z.enum([
    'image/jpeg', 'image/png', 'image/gif',
    'image/webp', 'image/svg+xml',
  ]),
  size: z.number().max(5 * 1024 * 1024), // 5MB max
});
```

---

## File Storage

| Environment | Strategy | Path |
|-------------|----------|------|
| Development | Local filesystem | `public/uploads/` |
| Production | Vercel Blob / Uploadthing (future) | Cloud URL |

### File Naming
- Format: `{cuid}.{ext}` (e.g., `clxyz123.webp`)
- No spaces or special characters
- Original filename discarded for security

---

## Acceptance Criteria

- [ ] Admin can upload a cover image for a post
- [ ] Admin can insert images into the editor via toolbar/slash command
- [ ] Only allowed file types are accepted (JPEG, PNG, GIF, WebP, SVG)
- [ ] Files over 5MB are rejected with clear error message
- [ ] Uploaded files are saved to `public/uploads/`
- [ ] File names are sanitized (cuid-based)
- [ ] Upload returns a URL that resolves to the image
- [ ] Images display correctly in the editor
- [ ] Images display correctly on public post pages
- [ ] Upload errors show user-friendly messages

---

*Feature Requirement • FR-005 • MUS*
