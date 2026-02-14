import { describe, it, expect } from 'vitest'
import {
    createPostSchema,
    updatePostSchema,
    postFiltersSchema,
    postStatusSchema,
} from '@/lib/validations/post.schema'
import { createTagSchema, updateTagSchema } from '@/lib/validations/tag.schema'
import {
    createCategorySchema,
    updateCategorySchema,
} from '@/lib/validations/category.schema'

describe('postStatusSchema', () => {
    it('accepts DRAFT status', () => {
        const result = postStatusSchema.safeParse('DRAFT')
        expect(result.success).toBe(true)
    })

    it('accepts PUBLISHED status', () => {
        const result = postStatusSchema.safeParse('PUBLISHED')
        expect(result.success).toBe(true)
    })

    it('rejects invalid status', () => {
        const result = postStatusSchema.safeParse('INVALID')
        expect(result.success).toBe(false)
    })
})

describe('createPostSchema', () => {
    const validPost = {
        title: 'Test Post',
        content: { type: 'doc', content: [] },
    }

    it('validates a valid post', () => {
        const result = createPostSchema.safeParse(validPost)
        expect(result.success).toBe(true)
    })

    it('rejects empty title', () => {
        const result = createPostSchema.safeParse({
            ...validPost,
            title: '',
        })
        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0].message).toBe('Title is required')
        }
    })

    it('rejects title longer than 255 characters', () => {
        const result = createPostSchema.safeParse({
            ...validPost,
            title: 'a'.repeat(256),
        })
        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0].message).toBe('Title is too long')
        }
    })

    it('accepts optional slug', () => {
        const result = createPostSchema.safeParse({
            ...validPost,
            slug: 'my-custom-slug',
        })
        expect(result.success).toBe(true)
    })

    it('accepts optional excerpt', () => {
        const result = createPostSchema.safeParse({
            ...validPost,
            excerpt: 'This is a test excerpt',
        })
        expect(result.success).toBe(true)
    })

    it('rejects excerpt longer than 500 characters', () => {
        const result = createPostSchema.safeParse({
            ...validPost,
            excerpt: 'a'.repeat(501),
        })
        expect(result.success).toBe(false)
    })

    it('accepts valid cover image URL', () => {
        const result = createPostSchema.safeParse({
            ...validPost,
            coverImage: 'https://example.com/image.jpg',
        })
        expect(result.success).toBe(true)
    })

    it('rejects invalid cover image URL', () => {
        const result = createPostSchema.safeParse({
            ...validPost,
            coverImage: 'not-a-url',
        })
        expect(result.success).toBe(false)
    })

    it('accepts empty string for cover image', () => {
        const result = createPostSchema.safeParse({
            ...validPost,
            coverImage: '',
        })
        expect(result.success).toBe(true)
    })

    it('accepts tagIds array', () => {
        const result = createPostSchema.safeParse({
            ...validPost,
            tagIds: ['tag-1', 'tag-2'],
        })
        expect(result.success).toBe(true)
    })

    it('accepts categoryIds array', () => {
        const result = createPostSchema.safeParse({
            ...validPost,
            categoryIds: ['cat-1'],
        })
        expect(result.success).toBe(true)
    })

    it('accepts status field', () => {
        const result = createPostSchema.safeParse({
            ...validPost,
            status: 'PUBLISHED',
        })
        expect(result.success).toBe(true)
    })
})

describe('updatePostSchema', () => {
    it('allows partial updates', () => {
        const result = updatePostSchema.safeParse({ title: 'New Title' })
        expect(result.success).toBe(true)
    })

    it('allows empty object', () => {
        const result = updatePostSchema.safeParse({})
        expect(result.success).toBe(true)
    })

    it('still validates title if provided', () => {
        const result = updatePostSchema.safeParse({ title: '' })
        expect(result.success).toBe(false)
    })
})

describe('postFiltersSchema', () => {
    it('accepts empty filters', () => {
        const result = postFiltersSchema.safeParse({})
        expect(result.success).toBe(true)
    })

    it('accepts status filter', () => {
        const result = postFiltersSchema.safeParse({ status: 'DRAFT' })
        expect(result.success).toBe(true)
    })

    it('accepts tagSlug filter', () => {
        const result = postFiltersSchema.safeParse({ tagSlug: 'my-tag' })
        expect(result.success).toBe(true)
    })

    it('accepts categorySlug filter', () => {
        const result = postFiltersSchema.safeParse({ categorySlug: 'my-category' })
        expect(result.success).toBe(true)
    })

    it('accepts search filter', () => {
        const result = postFiltersSchema.safeParse({ search: 'test query' })
        expect(result.success).toBe(true)
    })

    it('coerces page to number', () => {
        const result = postFiltersSchema.safeParse({ page: '2' })
        expect(result.success).toBe(true)
        if (result.success) {
            expect(result.data.page).toBe(2)
        }
    })

    it('rejects negative page', () => {
        const result = postFiltersSchema.safeParse({ page: -1 })
        expect(result.success).toBe(false)
    })

    it('accepts sortBy options', () => {
        const sortOptions = ['createdAt', 'publishedAt', 'title', 'viewCount']
        sortOptions.forEach((sortBy) => {
            const result = postFiltersSchema.safeParse({ sortBy })
            expect(result.success).toBe(true)
        })
    })

    it('accepts sortOrder options', () => {
        const result1 = postFiltersSchema.safeParse({ sortOrder: 'asc' })
        const result2 = postFiltersSchema.safeParse({ sortOrder: 'desc' })
        expect(result1.success).toBe(true)
        expect(result2.success).toBe(true)
    })

    it('rejects limit greater than 100', () => {
        const result = postFiltersSchema.safeParse({ limit: 101 })
        expect(result.success).toBe(false)
    })
})

describe('createTagSchema', () => {
    it('validates a valid tag', () => {
        const result = createTagSchema.safeParse({ name: 'Test Tag' })
        expect(result.success).toBe(true)
    })

    it('rejects empty name', () => {
        const result = createTagSchema.safeParse({ name: '' })
        expect(result.success).toBe(false)
    })

    it('rejects name longer than 50 characters', () => {
        const result = createTagSchema.safeParse({ name: 'a'.repeat(51) })
        expect(result.success).toBe(false)
    })

    it('accepts optional slug', () => {
        const result = createTagSchema.safeParse({
            name: 'Test Tag',
            slug: 'test-tag',
        })
        expect(result.success).toBe(true)
    })
})

describe('updateTagSchema', () => {
    it('allows partial updates', () => {
        const result = updateTagSchema.safeParse({ name: 'New Name' })
        expect(result.success).toBe(true)
    })

    it('allows empty object', () => {
        const result = updateTagSchema.safeParse({})
        expect(result.success).toBe(true)
    })
})

describe('createCategorySchema', () => {
    it('validates a valid category', () => {
        const result = createCategorySchema.safeParse({ name: 'Test Category' })
        expect(result.success).toBe(true)
    })

    it('rejects empty name', () => {
        const result = createCategorySchema.safeParse({ name: '' })
        expect(result.success).toBe(false)
    })

    it('accepts optional description', () => {
        const result = createCategorySchema.safeParse({
            name: 'Test Category',
            description: 'A test category',
        })
        expect(result.success).toBe(true)
    })

    it('rejects description longer than 200 characters', () => {
        const result = createCategorySchema.safeParse({
            name: 'Test',
            description: 'a'.repeat(201),
        })
        expect(result.success).toBe(false)
    })
})

describe('updateCategorySchema', () => {
    it('allows partial updates', () => {
        const result = updateCategorySchema.safeParse({ name: 'New Name' })
        expect(result.success).toBe(true)
    })

    it('allows updating only description', () => {
        const result = updateCategorySchema.safeParse({
            description: 'New description',
        })
        expect(result.success).toBe(true)
    })
})
