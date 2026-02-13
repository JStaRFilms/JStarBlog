'use server'

import { revalidatePath } from 'next/cache'
import { createCategorySchema, updateCategorySchema } from '@/lib/validations'
import * as categoryService from '@/features/categories/services/category.service'

export async function getAllCategories() {
    return categoryService.getAllCategories()
}

export async function getCategoryBySlug(slug: string) {
    return categoryService.getCategoryBySlug(slug)
}

export async function getCategoryById(id: string) {
    return categoryService.getCategoryById(id)
}

export async function createCategory(data: unknown) {
    const validatedData = createCategorySchema.parse(data)
    const category = await categoryService.createCategory(validatedData)
    revalidatePath('/admin/categories')
    revalidatePath('/blog')
    return category
}

export async function updateCategory(id: string, data: unknown) {
    const validatedData = updateCategorySchema.parse(data)
    const category = await categoryService.updateCategory(id, validatedData)
    revalidatePath('/admin/categories')
    revalidatePath('/blog')
    revalidatePath(`/blog/category/${category.slug}`)
    return category
}

export async function deleteCategory(id: string) {
    const category = await categoryService.getCategoryById(id)
    if (category) {
        revalidatePath('/admin/categories')
        revalidatePath('/blog')
        revalidatePath(`/blog/category/${category.slug}`)
    }
    return categoryService.deleteCategory(id)
}

export async function canDeleteCategory(id: string) {
    return categoryService.canDeleteCategory(id)
}
