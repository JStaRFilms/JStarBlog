import { createOpenRouter } from '@openrouter/ai-sdk-provider'

/**
 * OpenRouter AI configuration
 * Uses the free tier model: arcee-ai/trinity-large-preview:free
 * API key is server-side only - never exposed to client
 */

const openrouter = createOpenRouter({
    apiKey: process.env.OPENROUTER_API_KEY,
})

/**
 * Default model for AI generation
 * Free tier model that provides good quality text generation
 */
export const defaultModel = openrouter('arcee-ai/trinity-large-preview:free')

/**
 * Check if AI is configured (has API key)
 */
export function isAIConfigured(): boolean {
    return !!process.env.OPENROUTER_API_KEY
}