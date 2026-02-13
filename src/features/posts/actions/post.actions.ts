'use server'

import { revalidatePath } from 'next/cache'
import { createPostSchema, updatePostSchema, postFiltersSchema } from '@/lib/validations'
import * as postService from '@/features/posts/services/post.service'
import type { PostFilters } from '@/lib/validations'

export async function getAllPosts(filters?: PostFilters) {
    const validatedFilters = filters ? postFiltersSchema.parse(filters) : {}
    return postService.getAllPosts(validatedFilters)
}

export async function getPostBySlug(slug: string) {
    return postService.getPostBySlug(slug)
}

export async function getPostById(id: string) {
    return postService.getPostById(id)
}

export async function createPost(data: unknown) {
    const validatedData = createPostSchema.parse(data)
    const post = await postService.createPost(validatedData)
    revalidatePath('/admin/posts')
    revalidatePath('/blog')
    return post
}

export async function updatePost(id: string, data: unknown) {
    const validatedData = updatePostSchema.parse(data)
    const post = await postService.updatePost(id, validatedData)
    revalidatePath('/admin/posts')
    revalidatePath('/blog')
    revalidatePath(`/blog/${post.slug}`)
    return post
}

export async function deletePost(id: string) {
    const post = await postService.getPostById(id)
    if (post) {
        revalidatePath('/admin/posts')
        revalidatePath('/blog')
        revalidatePath(`/blog/${post.slug}`)
    }
    return postService.deletePost(id)
}

export async function publishPost(id: string) {
    const post = await postService.publishPost(id)
    revalidatePath('/admin/posts')
    revalidatePath('/blog')
    revalidatePath(`/blog/${post.slug}`)
    return post
}

export async function unpublishPost(id: string) {
    const post = await postService.unpublishPost(id)
    revalidatePath('/admin/posts')
    revalidatePath('/blog')
    revalidatePath(`/blog/${post.slug}`)
    return post
}

export async function getRelatedPosts(postId: string, limit?: number) {
    return postService.getRelatedPosts(postId, limit)
}
