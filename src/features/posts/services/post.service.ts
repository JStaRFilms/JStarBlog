import { db } from '@/lib/prisma'
import { generateSlug, calculateReadingTime } from '@/lib/utils'
import type { Post, PostStatus, Prisma } from '@prisma/client'
import type { CreatePostInput, UpdatePostInput, PostFilters } from '@/lib/validations'

export type PostWithRelations = Post & {
    tags: Array<{ tag: { id: string; name: string; slug: string } }>
    categories: Array<{ category: { id: string; name: string; slug: string } }>
}

export type PaginatedPosts = {
    posts: PostWithRelations[]
    total: number
    page: number
    limit: number
    totalPages: number
}

const defaultLimit = 10
const defaultSortBy = 'createdAt'
const defaultSortOrder = 'desc'

export async function getAllPosts(filters: PostFilters = {}): Promise<PaginatedPosts> {
    const {
        status,
        tagSlug,
        categorySlug,
        search,
        page = 1,
        limit = defaultLimit,
        sortBy = defaultSortBy,
        sortOrder = defaultSortOrder,
    } = filters

    const where: Prisma.PostWhereInput = {}

    if (status) {
        where.status = status as PostStatus
    }

    if (tagSlug) {
        where.tags = {
            some: {
                tag: { slug: tagSlug },
            },
        }
    }

    if (categorySlug) {
        where.categories = {
            some: {
                category: { slug: categorySlug },
            },
        }
    }

    if (search) {
        where.OR = [
            { title: { contains: search, mode: 'insensitive' } },
            { excerpt: { contains: search, mode: 'insensitive' } },
        ]
    }

    const [posts, total] = await Promise.all([
        db.post.findMany({
            where,
            include: {
                tags: {
                    include: {
                        tag: {
                            select: { id: true, name: true, slug: true },
                        },
                    },
                },
                categories: {
                    include: {
                        category: {
                            select: { id: true, name: true, slug: true },
                        },
                    },
                },
            },
            orderBy: { [sortBy]: sortOrder },
            skip: (page - 1) * limit,
            take: limit,
        }),
        db.post.count({ where }),
    ])

    return {
        posts,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
    }
}

export async function getPostBySlug(slug: string): Promise<PostWithRelations | null> {
    return db.post.findUnique({
        where: { slug },
        include: {
            tags: {
                include: {
                    tag: {
                        select: { id: true, name: true, slug: true },
                    },
                },
            },
            categories: {
                include: {
                    category: {
                        select: { id: true, name: true, slug: true },
                    },
                },
            },
        },
    })
}

export async function getPostById(id: string): Promise<PostWithRelations | null> {
    return db.post.findUnique({
        where: { id },
        include: {
            tags: {
                include: {
                    tag: {
                        select: { id: true, name: true, slug: true },
                    },
                },
            },
            categories: {
                include: {
                    category: {
                        select: { id: true, name: true, slug: true },
                    },
                },
            },
        },
    })
}

export async function createPost(data: CreatePostInput): Promise<Post> {
    const slug = data.slug || generateSlug(data.title)
    const readingTime = calculateReadingTime(data.content as Record<string, unknown>)

    const { tagIds, categoryIds, ...postData } = data

    return db.post.create({
        data: {
            ...postData,
            slug,
            readingTime,
            content: postData.content as Prisma.JsonObject,
            ...(tagIds && {
                tags: {
                    create: tagIds.map((tagId) => ({ tagId })),
                },
            }),
            ...(categoryIds && {
                categories: {
                    create: categoryIds.map((categoryId) => ({ categoryId })),
                },
            }),
        },
    })
}

export async function updatePost(id: string, data: UpdatePostInput): Promise<Post> {
    const existingPost = await db.post.findUnique({ where: { id } })
    if (!existingPost) {
        throw new Error('Post not found')
    }

    const { tagIds, categoryIds, content, ...postData } = data

    let readingTime: number | undefined
    if (content) {
        readingTime = calculateReadingTime(content as Record<string, unknown>)
    }

    const updateData: Prisma.PostUpdateInput = {
        ...postData,
        ...(readingTime !== undefined && { readingTime }),
    }
    
    if (content) {
        updateData.content = content as Prisma.InputJsonValue
    }

    if (tagIds !== undefined) {
        updateData.tags = {
            deleteMany: {},
            create: tagIds.map((tagId) => ({ tagId })),
        }
    }

    if (categoryIds !== undefined) {
        updateData.categories = {
            deleteMany: {},
            create: categoryIds.map((categoryId) => ({ categoryId })),
        }
    }

    return db.post.update({
        where: { id },
        data: updateData,
    })
}

export async function deletePost(id: string): Promise<Post> {
    return db.post.delete({ where: { id } })
}

export async function publishPost(id: string): Promise<Post> {
    const post = await db.post.findUnique({ where: { id } })
    if (!post) {
        throw new Error('Post not found')
    }

    return db.post.update({
        where: { id },
        data: {
            status: 'PUBLISHED',
            publishedAt: post.publishedAt || new Date(),
        },
    })
}

export async function unpublishPost(id: string): Promise<Post> {
    return db.post.update({
        where: { id },
        data: {
            status: 'DRAFT',
        },
    })
}

export async function incrementViewCount(id: string): Promise<Post> {
    return db.post.update({
        where: { id },
        data: {
            viewCount: { increment: 1 },
        },
    })
}

export async function getRelatedPosts(postId: string, limit = 3): Promise<PostWithRelations[]> {
    const post = await db.post.findUnique({
        where: { id: postId },
        include: { tags: true },
    })

    if (!post) return []

    const tagIds = post.tags.map((t) => t.tagId)

    if (tagIds.length === 0) return []

    return db.post.findMany({
        where: {
            id: { not: postId },
            status: 'PUBLISHED',
            tags: {
                some: {
                    tagId: { in: tagIds },
                },
            },
        },
        include: {
            tags: {
                include: {
                    tag: { select: { id: true, name: true, slug: true } },
                },
            },
            categories: {
                include: {
                    category: { select: { id: true, name: true, slug: true } },
                },
            },
        },
        take: limit,
        orderBy: { publishedAt: 'desc' },
    })
}
