'use server'

import { revalidatePath } from 'next/cache'
import { createTagSchema, updateTagSchema } from '@/lib/validations'
import * as tagService from '@/features/tags/services/tag.service'

export async function getAllTags() {
    return tagService.getAllTags()
}

export async function getTagBySlug(slug: string) {
    return tagService.getTagBySlug(slug)
}

export async function getTagById(id: string) {
    return tagService.getTagById(id)
}

export async function createTag(data: unknown) {
    const validatedData = createTagSchema.parse(data)
    const tag = await tagService.createTag(validatedData)
    revalidatePath('/admin/tags')
    revalidatePath('/blog')
    return tag
}

export async function updateTag(id: string, data: unknown) {
    const validatedData = updateTagSchema.parse(data)
    const tag = await tagService.updateTag(id, validatedData)
    revalidatePath('/admin/tags')
    revalidatePath('/blog')
    revalidatePath(`/blog/tag/${tag.slug}`)
    return tag
}

export async function deleteTag(id: string) {
    const tag = await tagService.getTagById(id)
    if (tag) {
        revalidatePath('/admin/tags')
        revalidatePath('/blog')
        revalidatePath(`/blog/tag/${tag.slug}`)
    }
    return tagService.deleteTag(id)
}

export async function canDeleteTag(id: string) {
    return tagService.canDeleteTag(id)
}
