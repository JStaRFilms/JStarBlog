import { generateText } from 'ai'
import { defaultModel, isAIConfigured } from '@/lib/ai'

/**
 * Extracts plain text from TipTap JSON content for AI processing
 */
function extractTextFromContent(content: Record<string, unknown>): string {
    if (typeof content !== 'object' || content === null) return ''

    let text = ''

    if (content.type === 'text' && typeof content.text === 'string') {
        text = content.text
    }

    if (Array.isArray(content.content)) {
        for (const child of content.content) {
            text += ' ' + extractTextFromContent(child as Record<string, unknown>)
        }
    }

    return text.trim()
}

export interface GenerateExcerptResult {
    success: boolean
    excerpt?: string
    error?: string
}

export interface GenerateSEOResult {
    success: boolean
    seoTitle?: string
    seoDescription?: string
    error?: string
}

/**
 * AI Service for content generation
 * All methods are server-side only - API key is never exposed to client
 */
export const aiService = {
    /**
     * Generate a post excerpt from content
     * @param title - Post title
     * @param content - TipTap JSON content
     * @returns Generated excerpt (max 160 characters)
     */
    async generateExcerpt(
        title: string,
        content: Record<string, unknown>
    ): Promise<GenerateExcerptResult> {
        if (!isAIConfigured()) {
            return {
                success: false,
                error: 'AI service is not configured. Please add OPENROUTER_API_KEY to your environment.',
            }
        }

        const textContent = extractTextFromContent(content)

        if (!textContent) {
            return {
                success: false,
                error: 'No content available to generate excerpt.',
            }
        }

        try {
            const { text } = await generateText({
                model: defaultModel,
                prompt: `Generate a compelling excerpt (max 160 characters) for a blog post.

Title: ${title}

Content preview: ${textContent.slice(0, 1000)}

Requirements:
- Maximum 160 characters
- Engaging and informative
- No quotes or special formatting
- Just the plain text excerpt

Excerpt:`,
            })

            const excerpt = text.trim().slice(0, 160)

            return {
                success: true,
                excerpt,
            }
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to generate excerpt'
            return {
                success: false,
                error: message,
            }
        }
    },

    /**
     * Generate SEO title and description from content
     * @param title - Post title
     * @param content - TipTap JSON content
     * @returns Generated SEO title (max 60 chars) and description (max 160 chars)
     */
    async generateSEO(
        title: string,
        content: Record<string, unknown>
    ): Promise<GenerateSEOResult> {
        if (!isAIConfigured()) {
            return {
                success: false,
                error: 'AI service is not configured. Please add OPENROUTER_API_KEY to your environment.',
            }
        }

        const textContent = extractTextFromContent(content)

        if (!textContent) {
            return {
                success: false,
                error: 'No content available to generate SEO.',
            }
        }

        try {
            const { text } = await generateText({
                model: defaultModel,
                prompt: `Generate SEO metadata for a blog post.

Title: ${title}

Content preview: ${textContent.slice(0, 1500)}

Requirements:
- SEO Title: Maximum 60 characters, compelling for search results
- SEO Description: Maximum 160 characters, informative and engaging

Format your response exactly like this:
TITLE: [your seo title here]
DESCRIPTION: [your seo description here]

Response:`,
            })

            // Parse the response
            const titleMatch = text.match(/TITLE:\s*(.+)/i)
            const descMatch = text.match(/DESCRIPTION:\s*(.+)/i)

            const seoTitle = titleMatch?.[1]?.trim().slice(0, 60) || title.slice(0, 60)
            const seoDescription = descMatch?.[1]?.trim().slice(0, 160) || ''

            if (!seoDescription) {
                return {
                    success: false,
                    error: 'Failed to parse SEO metadata from AI response.',
                }
            }

            return {
                success: true,
                seoTitle,
                seoDescription,
            }
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to generate SEO'
            return {
                success: false,
                error: message,
            }
        }
    },
}