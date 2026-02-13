# FR-006: SEO & Metadata

## Overview

SEO-optimized metadata on all public pages, including dynamic title/description, Open Graph tags, Twitter Cards, JSON-LD structured data, clean slug-based URLs, and an RSS feed.

## User Story

As an admin, I want to set SEO titles, descriptions, slugs, and generate RSS feeds, so that my blog is discoverable by search engines and RSS readers.

---

## SEO Fields on Post

| Field | Column | Description |
|-------|--------|-------------|
| SEO Title | `seoTitle` | Override for `<title>` tag. Falls back to `title`. Max 60 chars. |
| SEO Description | `seoDescription` | Override for `<meta description>`. Falls back to `excerpt`. Max 160 chars. |
| Slug | `slug` | URL path: `/{slug}`. Auto-generated, manually overridable. |

---

## Dynamic Metadata (Next.js)

### Post Page

```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const post = await postService.getBySlug(params.slug);
  if (!post) return {};

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt || '';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime: post.publishedAt?.toISOString(),
      authors: ['J-Star'],
      images: post.coverImage ? [{ url: post.coverImage }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: post.coverImage ? [post.coverImage] : [],
    },
  };
}
```

### Blog Listing

```typescript
export const metadata: Metadata = {
  title: 'J-Star Blog',
  description: 'Thoughts, tutorials, and insights from J-Star.',
  openGraph: { title: 'J-Star Blog', type: 'website' },
};
```

---

## JSON-LD Structured Data

Add `BlogPosting` schema to individual post pages:

```typescript
function PostJsonLd({ post }: { post: Post }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    image: post.coverImage,
    author: { '@type': 'Person', name: 'J-Star' },
    wordCount: post.readingTime * 200, // Approximate
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
```

---

## RSS Feed

Route handler at `/api/feed` generating XML:

```typescript
// app/api/feed/route.ts
export async function GET() {
  const posts = await postService.getPublished({ limit: 20 });
  
  const feed = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>J-Star Blog</title>
    <link>${siteUrl}</link>
    <description>Thoughts, tutorials, and insights from J-Star.</description>
    ${posts.map(post => `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${siteUrl}/${post.slug}</link>
      <description>${escapeXml(post.excerpt || '')}</description>
      <pubDate>${post.publishedAt?.toUTCString()}</pubDate>
      <guid>${siteUrl}/${post.slug}</guid>
    </item>`).join('')}
  </channel>
</rss>`;

  return new Response(feed, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
```

---

## Acceptance Criteria

- [ ] Each public page has a dynamic `<title>` tag
- [ ] Each post page has `<meta name="description">`
- [ ] SEO title/description fields editable in admin post form
- [ ] SEO fields fall back to title/excerpt if not set
- [ ] Open Graph tags generated for post pages
- [ ] Twitter Card tags generated for post pages
- [ ] JSON-LD `BlogPosting` structured data on post pages
- [ ] RSS feed available at `/api/feed`
- [ ] RSS feed contains latest 20 published posts
- [ ] RSS feed returns valid XML with correct content type
- [ ] Slugs are clean, lowercase, hyphenated
- [ ] Canonical URLs are set on post pages

---

*Feature Requirement • FR-006 • MUS*
