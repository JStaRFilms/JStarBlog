import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
    getAllCategories,
    getCategoryBySlug,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
} from '@/features/categories/services/category.service'

// Mock the prisma module - must be at top level and use vi.fn() inside the factory
vi.mock('@/lib/prisma', () => ({
    db: {
        category: {
            findMany: vi.fn(),
            findUnique: vi.fn(),
            create: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
            count: vi.fn(),
        },
        postCategory: {
            deleteMany: vi.fn(),
        },
    },
}))

// Import the mocked db after the mock is defined
import { db } from '@/lib/prisma'

describe('category.service', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    const mockCategoryData = {
        id: 'cat-1',
        name: 'Test Category',
        slug: 'test-category',
        description: 'Test description',
        createdAt: new Date(),
        updatedAt: new Date(),
        _count: { posts: 0 },
    }

    describe('getAllCategories', () => {
        it('returns all categories with post count', async () => {
            vi.mocked(db.category.findMany).mockResolvedValue([mockCategoryData])

            const result = await getAllCategories()

            expect(result).toHaveLength(1)
            expect(result[0]).toEqual(mockCategoryData)
            expect(db.category.findMany).toHaveBeenCalledWith(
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

    describe('getCategoryBySlug', () => {
        it('returns category by slug with posts', async () => {
            const categoryWithPosts = {
                ...mockCategoryData,
                posts: [],
            }
            vi.mocked(db.category.findUnique).mockResolvedValue(categoryWithPosts)

            const result = await getCategoryBySlug('test-category')

            expect(result).toEqual(categoryWithPosts)
            expect(db.category.findUnique).toHaveBeenCalledWith({
                where: { slug: 'test-category' },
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
            vi.mocked(db.category.findUnique).mockResolvedValue(null)

            const result = await getCategoryBySlug('non-existent')

            expect(result).toBeNull()
        })
    })

    describe('getCategoryById', () => {
        it('returns category by id', async () => {
            vi.mocked(db.category.findUnique).mockResolvedValue(mockCategoryData)

            const result = await getCategoryById('cat-1')

            expect(result).toEqual(mockCategoryData)
            expect(db.category.findUnique).toHaveBeenCalledWith({
                where: { id: 'cat-1' },
            })
        })

        it('returns null for non-existent id', async () => {
            vi.mocked(db.category.findUnique).mockResolvedValue(null)

            const result = await getCategoryById('non-existent')

            expect(result).toBeNull()
        })
    })

    describe('createCategory', () => {
        it('creates a category with generated slug', async () => {
            vi.mocked(db.category.create).mockResolvedValue(mockCategoryData)

            const result = await createCategory({ name: 'Test Category' })

            expect(db.category.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        name: 'Test Category',
                        slug: 'test-category',
                    }),
                })
            )
        })

        it('uses provided slug if given', async () => {
            vi.mocked(db.category.create).mockResolvedValue(mockCategoryData)

            await createCategory({ name: 'Test Category', slug: 'custom-slug' })

            expect(db.category.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        slug: 'custom-slug',
                    }),
                })
            )
        })

        it('creates category with description', async () => {
            vi.mocked(db.category.create).mockResolvedValue(mockCategoryData)

            await createCategory({
                name: 'Test Category',
                description: 'A test category',
            })

            expect(db.category.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        description: 'A test category',
                    }),
                })
            )
        })
    })

    describe('updateCategory', () => {
        it('updates category name', async () => {
            vi.mocked(db.category.update).mockResolvedValue({
                ...mockCategoryData,
                name: 'Updated Category',
            })

            const result = await updateCategory('cat-1', { name: 'Updated Category' })

            expect(result.name).toBe('Updated Category')
        })

        it('regenerates slug when name changes', async () => {
            vi.mocked(db.category.update).mockResolvedValue({
                ...mockCategoryData,
                name: 'New Category Name',
                slug: 'new-category-name',
            })

            const result = await updateCategory('cat-1', { name: 'New Category Name' })

            expect(result.slug).toBe('new-category-name')
        })

        it('updates description', async () => {
            vi.mocked(db.category.update).mockResolvedValue({
                ...mockCategoryData,
                description: 'Updated description',
            })

            const result = await updateCategory('cat-1', { description: 'Updated description' })

            expect(result.description).toBe('Updated description')
        })
    })

    describe('deleteCategory', () => {
        it('throws error if category not found', async () => {
            vi.mocked(db.category.findUnique).mockResolvedValue(null)

            await expect(deleteCategory('non-existent')).rejects.toThrow(
                'Category not found'
            )
        })

        it('deletes category with no posts', async () => {
            vi.mocked(db.category.findUnique).mockResolvedValue({
                ...mockCategoryData,
                _count: { posts: 0 },
            } as unknown as typeof mockCategoryData)
            vi.mocked(db.category.delete).mockResolvedValue(mockCategoryData)

            const result = await deleteCategory('cat-1')

            expect(db.postCategory.deleteMany).not.toHaveBeenCalled()
            expect(db.category.delete).toHaveBeenCalledWith({
                where: { id: 'cat-1' },
            })
            expect(result).toEqual(mockCategoryData)
        })

        it('removes post associations before deleting category with posts', async () => {
            vi.mocked(db.category.findUnique).mockResolvedValue({
                ...mockCategoryData,
                _count: { posts: 5 },
            } as unknown as typeof mockCategoryData)
            vi.mocked(db.postCategory.deleteMany).mockResolvedValue({ count: 5 })
            vi.mocked(db.category.delete).mockResolvedValue(mockCategoryData)

            await deleteCategory('cat-1')

            expect(db.postCategory.deleteMany).toHaveBeenCalledWith({
                where: { categoryId: 'cat-1' },
            })
            expect(db.category.delete).toHaveBeenCalledWith({
                where: { id: 'cat-1' },
            })
        })
    })
})
