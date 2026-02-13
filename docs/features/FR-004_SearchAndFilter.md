# FR-004: Search & Filter

## Overview

Full-text search and filtering for the public blog. Users can search by title/content, filter by tags and categories, with URL-persistent state via `nuqs`.

## User Story

As a reader, I want to search posts and filter by tags/categories, so that I can find relevant content quickly.

---

## Components

### SearchBar (Client Component)
- Input with debounced search (300ms)
- Results update in real-time
- Clear button
- Keyboard shortcut: `Cmd/Ctrl + K` to focus

### FilterPanel (Client Component)
- Tag filter: multi-select or chip/badge toggles
- Category filter: dropdown or chip/badge toggles
- Active filters displayed as removable badges
- "Clear all filters" button

### SearchResultsPage (Server Component)
- Shows results matching search query
- Highlights matched terms in excerpts
- Falls back to "No results found" with suggestions

---

## URL State (nuqs)

All search/filter state persisted in URL params for shareability:

```typescript
// Using nuqs for type-safe URL params
import { parseAsString, parseAsArrayOf, useQueryState } from 'nuqs';

const [search, setSearch] = useQueryState('q', parseAsString.withDefault(''));
const [tags, setTags] = useQueryState('tags', parseAsArrayOf(parseAsString, ','));
const [category, setCategory] = useQueryState('category', parseAsString);
const [page, setPage] = useQueryState('page', parseAsInteger.withDefault(1));
```

URL example: `/?q=nextjs&tags=react,typescript&category=tutorials&page=2`

---

## Search Service

```typescript
// features/search/search.service.ts
export const searchService = {
  async searchPosts(query: string, filters: SearchFilters): Promise<PaginatedResult<Post>> {
    return db.post.findMany({
      where: {
        status: 'PUBLISHED',
        AND: [
          query ? {
            OR: [
              { title: { contains: query, mode: 'insensitive' } },
              { excerpt: { contains: query, mode: 'insensitive' } },
            ],
          } : {},
          filters.tags?.length ? {
            tags: { some: { tag: { slug: { in: filters.tags } } } },
          } : {},
          filters.category ? {
            categories: { some: { category: { slug: filters.category } } },
          } : {},
        ],
      },
      include: { tags: { include: { tag: true } }, categories: { include: { category: true } } },
      orderBy: { publishedAt: 'desc' },
      skip: (filters.page - 1) * filters.limit,
      take: filters.limit,
    });
  },
};
```

---

## Acceptance Criteria

- [ ] Search bar accepts text input and shows matching posts
- [ ] Search is debounced (300ms delay)
- [ ] Search matches against post title and excerpt
- [ ] Filter by tag shows only posts with that tag
- [ ] Filter by category shows only posts in that category
- [ ] Multiple tag filters can be applied simultaneously (AND logic)
- [ ] Active filters display as removable badges
- [ ] "Clear all" button resets all filters
- [ ] Search/filter state is persisted in URL params via nuqs
- [ ] Sharing a filtered URL reproduces the same results
- [ ] Empty results show "No posts found" message
- [ ] Search works with pagination
- [ ] `Cmd/Ctrl + K` focuses the search input

---

*Feature Requirement • FR-004 • MUS*
