import { db } from '@/lib/prisma'
import { generateSlug } from '@/lib/utils'
import type { Tag, Prisma } from '@prisma/client'
import type { CreateTagInput, UpdateTagInput } from '@/lib/validations'

export type TagWithPostCount = Tag & { _count: { posts: number } }
export type TagWithPosts = Tag & { posts: Array<{ post: { id: string; title: string; slug: string } }> }

export async function getAllTags(): Promise<TagWithPostCount[]> {
    return db.tag.findMany({
        include: {
            _count: {
                select: { posts: true },
            },
        },
        orderBy: { name: 'asc' },
    })
}

export async function getTagBySlug(slug: string): Promise<TagWithPosts | null> {
    return db.tag.findUnique({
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

export async function getTagById(id: string): Promise<Tag | null> {
    return db.tag.findUnique({ where: { id } })
}

export async function createTag(data: CreateTagInput): Promise<Tag> {
    const slug = data.slug || generateSlug(data.name)

    return db.tag.create({
        data: {
            name: data.name,
            slug,
        },
    })
}

export async function updateTag(id: string, data: UpdateTagInput): Promise<Tag> {
    const updateData: Prisma.TagUpdateInput = { ...data }

    if (data.name && !data.slug) {
        updateData.slug = generateSlug(data.name)
    }

    return db.tag.update({
        where: { id },
        data: updateData,
    })
}

export async function deleteTag(id: string): Promise<Tag> {
    const tag = await db.tag.findUnique({
        where: { id },
        include: { _count: { select: { posts: true } } },
    })

    if (!tag) {
        throw new Error('Tag not found')
    }

    if (tag._count.posts > 0) {
        await db.postTag.deleteMany({ where: { tagId: id } })
    }

    return db.tag.delete({ where: { id } })
}

export async function canDeleteTag(id: string): Promise<boolean> {
    const tag = await db.tag.findUnique({
        where: { id },
        include: { _count: { select: { posts: true } } },
    })

    return tag?._count.posts === 0
}
