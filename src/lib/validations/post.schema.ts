import { z } from 'zod'

export const postStatusSchema = z.enum(['DRAFT', 'PUBLISHED'])

export const createPostSchema = z.object({
    title: z.string().min(1, 'Title is required').max(255, 'Title is too long'),
    slug: z.string().min(1, 'Slug is required').max(255, 'Slug is too long').optional(),
    content: z.record(z.unknown()),
    excerpt: z.string().max(500, 'Excerpt is too long').optional(),
    coverImage: z.string().url('Invalid cover image URL').optional().or(z.literal('')),
    seoTitle: z.string().max(60, 'SEO title is too long').optional(),
    seoDescription: z.string().max(160, 'SEO description is too long').optional(),
    status: postStatusSchema.optional(),
    tagIds: z.array(z.string()).optional(),
    categoryIds: z.array(z.string()).optional(),
})

export const updatePostSchema = createPostSchema.partial()

export type CreatePostInput = z.infer<typeof createPostSchema>
export type UpdatePostInput = z.infer<typeof updatePostSchema>

export const postFiltersSchema = z.object({
    status: postStatusSchema.optional(),
    tagSlug: z.string().optional(),
    categorySlug: z.string().optional(),
    search: z.string().optional(),
    page: z.coerce.number().int().positive().optional(),
    limit: z.coerce.number().int().positive().max(100).optional(),
    sortBy: z.enum(['createdAt', 'publishedAt', 'title', 'viewCount']).optional(),
    sortOrder: z.enum(['asc', 'desc']).optional(),
})

export type PostFilters = z.infer<typeof postFiltersSchema>
