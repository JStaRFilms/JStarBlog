import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
    getAllPosts,
    getPostBySlug,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    publishPost,
    unpublishPost,
    incrementViewCount,
    getRelatedPosts,
} from '@/features/posts/services/post.service'

// Mock the prisma module - must be at top level and use vi.fn() inside the factory
vi.mock('@/lib/prisma', () => ({
    db: {
        post: {
            findMany: vi.fn(),
            findUnique: vi.fn(),
            create: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
            count: vi.fn(),
        },
        tag: {
            findMany: vi.fn(),
            findUnique: vi.fn(),
            create: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
        },
        category: {
            findMany: vi.fn(),
            findUnique: vi.fn(),
            create: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
        },
    },
}))

// Import the mocked db after the mock is defined
import { db } from '@/lib/prisma'

describe('post.service', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    const mockPostData = {
        id: 'post-1',
        title: 'Test Post',
        slug: 'test-post',
        content: { type: 'doc', content: [] },
        excerpt: 'Test excerpt',
        coverImage: null,
        seoTitle: null,
        seoDescription: null,
        status: 'DRAFT' as const,
        viewCount: 0,
        readingTime: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
        publishedAt: null,
        tags: [],
        categories: [],
    }

    describe('getAllPosts', () => {
        it('returns paginated posts with default values', async () => {
            vi.mocked(db.post.findMany).mockResolvedValue([mockPostData])
            vi.mocked(db.post.count).mockResolvedValue(1)

            const result = await getAllPosts()

            expect(result.posts).toHaveLength(1)
            expect(result.total).toBe(1)
            expect(result.page).toBe(1)
            expect(result.limit).toBe(10)
            expect(result.totalPages).toBe(1)
        })

        it('filters by status', async () => {
            vi.mocked(db.post.findMany).mockResolvedValue([mockPostData])
            vi.mocked(db.post.count).mockResolvedValue(1)

            await getAllPosts({ status: 'DRAFT' })

            expect(db.post.findMany).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: expect.objectContaining({ status: 'DRAFT' }),
                })
            )
        })

        it('filters by tagSlug', async () => {
            vi.mocked(db.post.findMany).mockResolvedValue([mockPostData])
            vi.mocked(db.post.count).mockResolvedValue(1)

            await getAllPosts({ tagSlug: 'my-tag' })

            expect(db.post.findMany).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: expect.objectContaining({
                        tags: { some: { tag: { slug: 'my-tag' } } },
                    }),
                })
            )
        })

        it('filters by categorySlug', async () => {
            vi.mocked(db.post.findMany).mockResolvedValue([mockPostData])
            vi.mocked(db.post.count).mockResolvedValue(1)

            await getAllPosts({ categorySlug: 'my-category' })

            expect(db.post.findMany).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: expect.objectContaining({
                        categories: { some: { category: { slug: 'my-category' } } },
                    }),
                })
            )
        })

        it('searches in title and excerpt', async () => {
            vi.mocked(db.post.findMany).mockResolvedValue([mockPostData])
            vi.mocked(db.post.count).mockResolvedValue(1)

            await getAllPosts({ search: 'test query' })

            expect(db.post.findMany).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: expect.objectContaining({
                        OR: [
                            { title: { contains: 'test query', mode: 'insensitive' } },
                            { excerpt: { contains: 'test query', mode: 'insensitive' } },
                        ],
                    }),
                })
            )
        })

        it('calculates correct pagination', async () => {
            vi.mocked(db.post.findMany).mockResolvedValue([])
            vi.mocked(db.post.count).mockResolvedValue(25)

            const result = await getAllPosts({ page: 2, limit: 10 })

            expect(result.totalPages).toBe(3)
            expect(result.page).toBe(2)
            expect(db.post.findMany).toHaveBeenCalledWith(
                expect.objectContaining({
                    skip: 10,
                    take: 10,
                })
            )
        })
    })

    describe('getPostBySlug', () => {
        it('returns post with relations', async () => {
            vi.mocked(db.post.findUnique).mockResolvedValue(mockPostData)

            const result = await getPostBySlug('test-post')

            expect(result).toEqual(mockPostData)
            expect(db.post.findUnique).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: { slug: 'test-post' },
                })
            )
        })

        it('returns null for non-existent slug', async () => {
            vi.mocked(db.post.findUnique).mockResolvedValue(null)

            const result = await getPostBySlug('non-existent')

            expect(result).toBeNull()
        })
    })

    describe('getPostById', () => {
        it('returns post by id', async () => {
            vi.mocked(db.post.findUnique).mockResolvedValue(mockPostData)

            const result = await getPostById('post-1')

            expect(result).toEqual(mockPostData)
            expect(db.post.findUnique).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: { id: 'post-1' },
                })
            )
        })

        it('returns null for non-existent id', async () => {
            vi.mocked(db.post.findUnique).mockResolvedValue(null)

            const result = await getPostById('non-existent')

            expect(result).toBeNull()
        })
    })

    describe('createPost', () => {
        it('creates a post with generated slug', async () => {
            vi.mocked(db.post.create).mockResolvedValue(mockPostData)

            const result = await createPost({
                title: 'Test Post',
                content: { type: 'doc', content: [] },
            })

            expect(db.post.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        title: 'Test Post',
                        slug: 'test-post',
                    }),
                })
            )
        })

        it('uses provided slug if given', async () => {
            vi.mocked(db.post.create).mockResolvedValue(mockPostData)

            await createPost({
                title: 'Test Post',
                slug: 'custom-slug',
                content: { type: 'doc', content: [] },
            })

            expect(db.post.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        slug: 'custom-slug',
                    }),
                })
            )
        })

        it('creates post with tags', async () => {
            vi.mocked(db.post.create).mockResolvedValue(mockPostData)

            await createPost({
                title: 'Test Post',
                content: { type: 'doc', content: [] },
                tagIds: ['tag-1', 'tag-2'],
            })

            expect(db.post.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        tags: {
                            create: [{ tagId: 'tag-1' }, { tagId: 'tag-2' }],
                        },
                    }),
                })
            )
        })

        it('creates post with categories', async () => {
            vi.mocked(db.post.create).mockResolvedValue(mockPostData)

            await createPost({
                title: 'Test Post',
                content: { type: 'doc', content: [] },
                categoryIds: ['cat-1'],
            })

            expect(db.post.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        categories: {
                            create: [{ categoryId: 'cat-1' }],
                        },
                    }),
                })
            )
        })
    })

    describe('updatePost', () => {
        it('throws error if post not found', async () => {
            vi.mocked(db.post.findUnique).mockResolvedValue(null)

            await expect(
                updatePost('non-existent', { title: 'New Title' })
            ).rejects.toThrow('Post not found')
        })

        it('updates post title', async () => {
            vi.mocked(db.post.findUnique).mockResolvedValue(mockPostData)
            vi.mocked(db.post.update).mockResolvedValue({
                ...mockPostData,
                title: 'New Title',
            })

            const result = await updatePost('post-1', { title: 'New Title' })

            expect(result.title).toBe('New Title')
        })

        it('updates tags when provided', async () => {
            vi.mocked(db.post.findUnique).mockResolvedValue(mockPostData)
            vi.mocked(db.post.update).mockResolvedValue(mockPostData)

            await updatePost('post-1', { tagIds: ['tag-1'] })

            expect(db.post.update).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        tags: {
                            deleteMany: {},
                            create: [{ tagId: 'tag-1' }],
                        },
                    }),
                })
            )
        })
    })

    describe('deletePost', () => {
        it('deletes a post', async () => {
            vi.mocked(db.post.delete).mockResolvedValue(mockPostData)

            const result = await deletePost('post-1')

            expect(db.post.delete).toHaveBeenCalledWith({
                where: { id: 'post-1' },
            })
            expect(result).toEqual(mockPostData)
        })
    })

    describe('publishPost', () => {
        it('throws error if post not found', async () => {
            vi.mocked(db.post.findUnique).mockResolvedValue(null)

            await expect(publishPost('non-existent')).rejects.toThrow(
                'Post not found'
            )
        })

        it('publishes a draft post', async () => {
            vi.mocked(db.post.findUnique).mockResolvedValue(mockPostData)
            vi.mocked(db.post.update).mockResolvedValue({
                ...mockPostData,
                status: 'PUBLISHED',
                publishedAt: expect.any(Date),
            })

            const result = await publishPost('post-1')

            expect(result.status).toBe('PUBLISHED')
            expect(result.publishedAt).toBeDefined()
        })

        it('keeps existing publishedAt date', async () => {
            const existingDate = new Date('2024-01-01')
            vi.mocked(db.post.findUnique).mockResolvedValue({
                ...mockPostData,
                publishedAt: existingDate,
            })
            vi.mocked(db.post.update).mockResolvedValue({
                ...mockPostData,
                status: 'PUBLISHED',
                publishedAt: existingDate,
            })

            const result = await publishPost('post-1')

            expect(result.publishedAt).toEqual(existingDate)
        })
    })

    describe('unpublishPost', () => {
        it('unpublishes a post', async () => {
            vi.mocked(db.post.update).mockResolvedValue({
                ...mockPostData,
                status: 'DRAFT',
            })

            const result = await unpublishPost('post-1')

            expect(result.status).toBe('DRAFT')
        })
    })

    describe('incrementViewCount', () => {
        it('increments view count', async () => {
            vi.mocked(db.post.update).mockResolvedValue({
                ...mockPostData,
                viewCount: 1,
            })

            const result = await incrementViewCount('post-1')

            expect(db.post.update).toHaveBeenCalledWith({
                where: { id: 'post-1' },
                data: { viewCount: { increment: 1 } },
            })
            expect(result.viewCount).toBe(1)
        })
    })

    describe('getRelatedPosts', () => {
        it('returns empty array if post not found', async () => {
            vi.mocked(db.post.findUnique).mockResolvedValue(null)

            const result = await getRelatedPosts('non-existent')

            expect(result).toEqual([])
        })

        it('returns empty array if post has no tags', async () => {
            vi.mocked(db.post.findUnique).mockResolvedValue({
                ...mockPostData,
                tags: [],
            } as unknown as typeof mockPostData)

            const result = await getRelatedPosts('post-1')

            expect(result).toEqual([])
        })

        it('returns related posts with matching tags', async () => {
            const postWithTags = {
                ...mockPostData,
                tags: [{ tagId: 'tag-1' }, { tagId: 'tag-2' }],
            }
            vi.mocked(db.post.findUnique).mockResolvedValue(postWithTags)
            vi.mocked(db.post.findMany).mockResolvedValue([mockPostData])

            const result = await getRelatedPosts('post-1')

            expect(db.post.findMany).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: expect.objectContaining({
                        id: { not: 'post-1' },
                        status: 'PUBLISHED',
                        tags: {
                            some: {
                                tagId: { in: ['tag-1', 'tag-2'] },
                            },
                        },
                    }),
                })
            )
            expect(result).toHaveLength(1)
        })

        it('respects limit parameter', async () => {
            const postWithTags = {
                ...mockPostData,
                tags: [{ tagId: 'tag-1' }],
            }
            vi.mocked(db.post.findUnique).mockResolvedValue(postWithTags)
            vi.mocked(db.post.findMany).mockResolvedValue([])

            await getRelatedPosts('post-1', 5)

            expect(db.post.findMany).toHaveBeenCalledWith(
                expect.objectContaining({
                    take: 5,
                })
            )
        })
    })
})
