import { z } from 'zod'

export const createCategorySchema = z.object({
    name: z.string().min(1, 'Name is required').max(50, 'Name is too long'),
    slug: z.string().min(1, 'Slug is required').max(50, 'Slug is too long').optional(),
    description: z.string().max(200, 'Description is too long').optional(),
})

export const updateCategorySchema = createCategorySchema.partial()

export type CreateCategoryInput = z.infer<typeof createCategorySchema>
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>
