import { promises as fs } from 'fs'
import path from 'path'
import crypto from 'crypto'
import { uploadSchema, type UploadInput } from '@/lib/validations/upload.schema'

// Allowed MIME types for image uploads
const ALLOWED_IMAGE_TYPES = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
] as const

// MIME type to extension mapping
const MIME_TO_EXTENSION: Record<string, string> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/gif': 'gif',
    'image/webp': 'webp',
}

// Upload result type
export interface UploadResult {
    url: string
    filename: string
    size: number
    mimeType: string
}

// Get the uploads directory path
function getUploadsDir(): string {
    return path.join(process.cwd(), 'public', 'uploads')
}

/**
 * Validates and uploads an image file to local storage
 */
export async function uploadImage(data: UploadInput): Promise<UploadResult> {
    const { file } = data

    // Validate the file
    const validation = uploadSchema.safeParse({ file })
    if (!validation.success) {
        throw new Error(validation.error.errors[0]?.message || 'Invalid file')
    }

    // Get the file extension
    const extension = MIME_TO_EXTENSION[file.type] || 'bin'

    // Generate a unique filename using crypto.randomUUID()
    const filename = `${crypto.randomUUID()}.${extension}`

    // Get the uploads directory
    const uploadsDir = getUploadsDir()

    // Ensure the uploads directory exists
    await fs.mkdir(uploadsDir, { recursive: true })

    // Create the file path
    const filePath = path.join(uploadsDir, filename)

    // Convert the File to a Buffer and save
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    await fs.writeFile(filePath, buffer)

    // Return the public URL
    return {
        url: `/uploads/${filename}`,
        filename,
        size: file.size,
        mimeType: file.type,
    }
}

/**
 * Deletes an uploaded file
 */
export async function deleteUpload(filename: string): Promise<void> {
    const uploadsDir = getUploadsDir()
    const filePath = path.join(uploadsDir, filename)

    try {
        await fs.unlink(filePath)
    } catch (error) {
        // File doesn't exist, which is fine for deletion
        console.warn(`File not found for deletion: ${filename}`)
    }
}

/**
 * Validates if a file type is allowed
 */
export function isAllowedImageType(mimeType: string): boolean {
    return ALLOWED_IMAGE_TYPES.includes(mimeType as typeof ALLOWED_IMAGE_TYPES[number])
}
