import { db } from '@/lib/prisma'
import { generateSlug } from '@/lib/utils'
import type { Category, Prisma } from '@prisma/client'
import type { CreateCategoryInput, UpdateCategoryInput } from '@/lib/validations'

export type CategoryWithPostCount = Category & { _count: { posts: number } }
export type CategoryWithPosts = Category & { posts: Array<{ post: { id: string; title: string; slug: string } }> }

export async function getAllCategories(): Promise<CategoryWithPostCount[]> {
    return db.category.findMany({
        include: {
            _count: {
                select: { posts: true },
            },
        },
        orderBy: { name: 'asc' },
    })
}

export async function getCategoryBySlug(slug: string): Promise<CategoryWithPosts | null> {
    return db.category.findUnique({
        where: { slug },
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
}

export async function getCategoryById(id: string): Promise<Category | null> {
    return db.category.findUnique({ where: { id } })
}

export async function createCategory(data: CreateCategoryInput): Promise<Category> {
    const slug = data.slug || generateSlug(data.name)

    return db.category.create({
        data: {
            name: data.name,
            slug,
            description: data.description,
        },
    })
}

export async function updateCategory(id: string, data: UpdateCategoryInput): Promise<Category> {
    const updateData: Prisma.CategoryUpdateInput = { ...data }

    if (data.name && !data.slug) {
        updateData.slug = generateSlug(data.name)
    }

    return db.category.update({
        where: { id },
        data: updateData,
    })
}

export async function deleteCategory(id: string): Promise<Category> {
    const category = await db.category.findUnique({
        where: { id },
        include: { _count: { select: { posts: true } } },
    })

    if (!category) {
        throw new Error('Category not found')
    }

    if (category._count.posts > 0) {
        await db.postCategory.deleteMany({ where: { categoryId: id } })
    }

    return db.category.delete({ where: { id } })
}

export async function canDeleteCategory(id: string): Promise<boolean> {
    const category = await db.category.findUnique({
        where: { id },
        include: { _count: { select: { posts: true } } },
    })

    return category?._count.posts === 0
}
