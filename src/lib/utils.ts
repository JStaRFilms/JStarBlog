import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Combines class names using clsx and tailwind-merge
 * Useful for conditionally applying Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

/**
 * Generates a URL-friendly slug from a string
 * Converts to lowercase, removes special characters, and replaces spaces with hyphens
 */
export function generateSlug(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '') // Remove special characters except word characters and spaces/hyphens
        .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
        .replace(/^-+|-+$/g, '') // Remove leading and trailing hyphens
}

/**
 * Extracts text from TipTap JSON content
 */
function extractTextFromTipTap(node: Record<string, unknown>): string {
    if (typeof node !== 'object' || node === null) return ''
    
    let text = ''
    
    if (node.type === 'text' && typeof node.text === 'string') {
        text = node.text as string
    }
    
    if (Array.isArray(node.content)) {
        for (const child of node.content) {
            text += ' ' + extractTextFromTipTap(child as Record<string, unknown>)
        }
    }
    
    return text
}

/**
 * Calculates reading time in minutes based on word count
 * Accepts either a string or TipTap JSON object
 * Average reading speed: 200 words per minute
 */
export function calculateReadingTime(content: string | Record<string, unknown>): number {
    const wordsPerMinute = 200
    let text: string
    
    if (typeof content === 'string') {
        text = content
    } else {
        text = extractTextFromTipTap(content)
    }
    
    const wordCount = text.trim().split(/\s+/).filter(Boolean).length
    return Math.max(1, Math.ceil(wordCount / wordsPerMinute))
}

/**
 * Formats a date string for display
 */
export function formatDate(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date
    return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })
}

/**
 * Truncates text to a specified length with ellipsis
 */
export function truncate(text: string, length: number): string {
    if (text.length <= length) return text
    return text.slice(0, length).trim() + '...'
}
