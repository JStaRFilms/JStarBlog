import { z } from 'zod'

// Allowed MIME types for image uploads
const ALLOWED_IMAGE_TYPES = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
] as const

// Max file size: 5MB
const MAX_FILE_SIZE = 5 * 1024 * 1024

export const uploadSchema = z.object({
    file: z.instanceof(File).refine(
        (file) => file.size <= MAX_FILE_SIZE,
        'File size must be less than 5MB'
    ).refine(
        (file) => ALLOWED_IMAGE_TYPES.includes(file.type as typeof ALLOWED_IMAGE_TYPES[number]),
        'File must be an image (JPEG, PNG, GIF, or WebP)'
    ),
})

export type UploadInput = z.infer<typeof uploadSchema>

// Type for the validated file
export type ValidatedFile = {
    file: File
    extension: string
    mimeType: typeof ALLOWED_IMAGE_TYPES[number]
}
