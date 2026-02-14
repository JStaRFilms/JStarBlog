import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
    getAllTags,
    getTagBySlug,
    getTagById,
    createTag,
    updateTag,
    deleteTag,
} from '@/features/tags/services/tag.service'

// Mock the prisma module - must be at top level and use vi.fn() inside the factory
vi.mock('@/lib/prisma', () => ({
    db: {
        tag: {
            findMany: vi.fn(),
            findUnique: vi.fn(),
            create: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
            count: vi.fn(),
        },
        postTag: {
            deleteMany: vi.fn(),
        },
    },
}))

// Import the mocked db after the mock is defined
import { db } from '@/lib/prisma'

describe('tag.service', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    const mockTagData = {
        id: 'tag-1',
        name: 'Test Tag',
        slug: 'test-tag',
        createdAt: new Date(),
        updatedAt: new Date(),
        _count: { posts: 0 },
    }

    describe('getAllTags', () => {
        it('returns all tags with post count', async () => {
            vi.mocked(db.tag.findMany).mockResolvedValue([mockTagData])

            const result = await getAllTags()

            expect(result).toHaveLength(1)
            expect(result[0]).toEqual(mockTagData)
            expect(db.tag.findMany).toHaveBeenCalledWith(
                expect.objectContaining({
                    include: expect.objectContaining({
                        _count: expect.objectContaining({
                            select: { posts: true },
                        }),
                    }),
                    orderBy: { name: 'asc' },
                })
            )
        })
    })

    describe('getTagBySlug', () => {
        it('returns tag by slug with posts', async () => {
            const tagWithPosts = {
                ...mockTagData,
                posts: [],
            }
            vi.mocked(db.tag.findUnique).mockResolvedValue(tagWithPosts)

            const result = await getTagBySlug('test-tag')

            expect(result).toEqual(tagWithPosts)
            expect(db.tag.findUnique).toHaveBeenCalledWith({
                where: { slug: 'test-tag' },
                include: {
                    posts: {
                        include: {
                            post: {
                                select: { id: true, title: true, slug: true },
                            },
                        },
                    },
                },
            })
        })

        it('returns null for non-existent slug', async () => {
            vi.mocked(db.tag.findUnique).mockResolvedValue(null)

            const result = await getTagBySlug('non-existent')

            expect(result).toBeNull()
        })
    })

    describe('getTagById', () => {
        it('returns tag by id', async () => {
            vi.mocked(db.tag.findUnique).mockResolvedValue(mockTagData)

            const result = await getTagById('tag-1')

            expect(result).toEqual(mockTagData)
            expect(db.tag.findUnique).toHaveBeenCalledWith({
                where: { id: 'tag-1' },
            })
        })

        it('returns null for non-existent id', async () => {
            vi.mocked(db.tag.findUnique).mockResolvedValue(null)

            const result = await getTagById('non-existent')

            expect(result).toBeNull()
        })
    })

    describe('createTag', () => {
        it('creates a tag with generated slug', async () => {
            vi.mocked(db.tag.create).mockResolvedValue(mockTagData)

            const result = await createTag({ name: 'Test Tag' })

            expect(db.tag.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        name: 'Test Tag',
                        slug: 'test-tag',
                    }),
                })
            )
        })

        it('uses provided slug if given', async () => {
            vi.mocked(db.tag.create).mockResolvedValue(mockTagData)

            await createTag({ name: 'Test Tag', slug: 'custom-slug' })

            expect(db.tag.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        slug: 'custom-slug',
                    }),
                })
            )
        })
    })

    describe('updateTag', () => {
        it('updates tag name', async () => {
            vi.mocked(db.tag.update).mockResolvedValue({
                ...mockTagData,
                name: 'Updated Tag',
            })

            const result = await updateTag('tag-1', { name: 'Updated Tag' })

            expect(result.name).toBe('Updated Tag')
        })

        it('regenerates slug when name changes', async () => {
            vi.mocked(db.tag.update).mockResolvedValue({
                ...mockTagData,
                name: 'New Tag Name',
                slug: 'new-tag-name',
            })

            const result = await updateTag('tag-1', { name: 'New Tag Name' })

            expect(result.slug).toBe('new-tag-name')
        })
    })

    describe('deleteTag', () => {
        it('throws error if tag not found', async () => {
            vi.mocked(db.tag.findUnique).mockResolvedValue(null)

            await expect(deleteTag('non-existent')).rejects.toThrow(
                'Tag not found'
            )
        })

        it('deletes tag with no posts', async () => {
            vi.mocked(db.tag.findUnique).mockResolvedValue({
                ...mockTagData,
                _count: { posts: 0 },
            } as unknown as typeof mockTagData)
            vi.mocked(db.tag.delete).mockResolvedValue(mockTagData)

            const result = await deleteTag('tag-1')

            expect(db.postTag.deleteMany).not.toHaveBeenCalled()
            expect(db.tag.delete).toHaveBeenCalledWith({
                where: { id: 'tag-1' },
            })
            expect(result).toEqual(mockTagData)
        })

        it('removes post associations before deleting tag with posts', async () => {
            vi.mocked(db.tag.findUnique).mockResolvedValue({
                ...mockTagData,
                _count: { posts: 3 },
            } as unknown as typeof mockTagData)
            vi.mocked(db.postTag.deleteMany).mockResolvedValue({ count: 3 })
            vi.mocked(db.tag.delete).mockResolvedValue(mockTagData)

            await deleteTag('tag-1')

            expect(db.postTag.deleteMany).toHaveBeenCalledWith({
                where: { tagId: 'tag-1' },
            })
            expect(db.tag.delete).toHaveBeenCalledWith({
                where: { id: 'tag-1' },
            })
        })
    })
})
