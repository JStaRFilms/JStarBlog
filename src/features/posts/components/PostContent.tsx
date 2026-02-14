'use client'

import { generateHTMLFromJSON } from '@/features/editor/utils/generateHTML'
import type { EditorContent } from '@/features/editor/types'

interface PostContentProps {
    /** TipTap JSON content */
    content: EditorContent | null
    /** Additional CSS classes */
    className?: string
}

/**
 * Server component for rendering TipTap JSON content to HTML.
 * Uses the prose-jstar styling defined in globals.css.
 */
export function PostContent({ content, className }: PostContentProps) {
    if (!content) {
        return (
            <div className="text-jstar-muted italic">
                No content available.
            </div>
        )
    }

    const html = generateHTMLFromJSON(content)

    if (!html) {
        return (
            <div className="text-jstar-muted italic">
                Unable to render content.
            </div>
        )
    }

    return (
        <div
            className={`prose-jstar ${className || ''}`}
            dangerouslySetInnerHTML={{ __html: html }}
        />
    )
}
