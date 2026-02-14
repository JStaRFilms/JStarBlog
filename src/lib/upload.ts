// Client-side upload utility for image uploads

export interface UploadResponse {
    url: string
    filename: string
    size: number
    mimeType: string
}

export interface UploadError {
    error: string
}

/**
 * Uploads an image file to the server
 * @param file - The file to upload
 * @returns The upload result with the URL
 * @throws Error if upload fails
 */
export async function uploadImage(file: File): Promise<UploadResponse> {
    const formData = new FormData()
    formData.append('file', file)

    const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
    })

    if (!response.ok) {
        const errorData = await response.json() as UploadError
        throw new Error(errorData.error || 'Upload failed')
    }

    return response.json() as Promise<UploadResponse>
}

/**
 * Validates an image file before upload
 * @param file - The file to validate
 * @returns true if valid, throws error if invalid
 */
export function validateImageFile(file: File): boolean {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
    const maxSize = 5 * 1024 * 1024 // 5MB

    if (!allowedTypes.includes(file.type)) {
        throw new Error('Invalid file type. Allowed: JPEG, PNG, GIF, WebP')
    }

    if (file.size > maxSize) {
        throw new Error('File too large. Maximum size is 5MB')
    }

    return true
}

/**
 * Creates a preview URL for an image file
 * @param file - The file to preview
 * @returns Object with URL and cleanup function
 */
export function createImagePreview(file: File): { url: string; cleanup: () => void } {
    const url = URL.createObjectURL(file)
    return {
        url,
        cleanup: () => URL.revokeObjectURL(url),
    }
}
