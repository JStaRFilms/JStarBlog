'use server'

import { aiService } from '@/features/ai/services/ai.service'

/**
 * Server Action: Generate post excerpt from content
 * API key is server-side only - never exposed to client
 */
export async function generateExcerpt(
    title: string,
    content: Record<string, unknown>
) {
    return aiService.generateExcerpt(title, content)
}

/**
 * Server Action: Generate SEO metadata from content
 * API key is server-side only - never exposed to client
 */
export async function generateSEO(
    title: string,
    content: Record<string, unknown>
) {
    return aiService.generateSEO(title, content)
}