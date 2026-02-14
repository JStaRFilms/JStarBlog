'use client'

import { useState, useCallback } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CodeBlockProps {
    /** The highlighted HTML from Shiki */
    html: string
    /** Programming language */
    language: string
    /** Raw code for copying */
    code?: string
    /** Additional CSS classes */
    className?: string
}

/**
 * Client component for rendering code blocks with copy functionality
 * and language label. Used with Shiki-highlighted code.
 */
export function CodeBlock({ html, language, code, className }: CodeBlockProps) {
    const [copied, setCopied] = useState(false)

    const handleCopy = useCallback(async () => {
        const textToCopy = code || extractTextFromHtml(html)

        try {
            await navigator.clipboard.writeText(textToCopy)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch (error) {
            console.error('Failed to copy code:', error)
        }
    }, [html, code])

    return (
        <div className={cn('code-block-wrapper group', className)}>
            <div className="code-block-header">
                <span className="code-block-language">{language}</span>
                <button
                    onClick={handleCopy}
                    className="code-block-copy"
                    aria-label={copied ? 'Copied!' : 'Copy code'}
                >
                    {copied ? (
                        <>
                            <Check className="h-3 w-3" />
                            <span>Copied!</span>
                        </>
                    ) : (
                        <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                        </>
                    )}
                </button>
            </div>
            <div
                className="shiki-wrapper"
                dangerouslySetInnerHTML={{ __html: html }}
            />
        </div>
    )
}

/**
 * Extract plain text from HTML for copying
 */
function extractTextFromHtml(html: string): string {
    // Simple extraction - remove HTML tags
    return html
        .replace(/<[^>]*>/g, '')
        .replace(/</g, '<')
        .replace(/>/g, '>')
        .replace(/&/g, '&')
        .replace(/"/g, '"')
        .replace(/&#039;/g, "'")
        .trim()
}

/**
 * Code block wrapper for server-side rendering
 * This is used when we have pre-highlighted code from Shiki
 */
export function CodeBlockWrapper({
    children,
    language,
    code,
}: {
    children: React.ReactNode
    language: string
    code?: string
}) {
    const [copied, setCopied] = useState(false)

    const handleCopy = useCallback(async () => {
        const textToCopy = code || ''

        try {
            await navigator.clipboard.writeText(textToCopy)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch (error) {
            console.error('Failed to copy code:', error)
        }
    }, [code])

    return (
        <div className="code-block-wrapper group my-6">
            <div className="flex items-center justify-between px-4 py-2 bg-muted rounded-t-lg border border-b-0 border-border">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    {language}
                </span>
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-2 py-1 text-xs text-muted-foreground hover:text-foreground transition-colors rounded hover:bg-accent"
                    aria-label={copied ? 'Copied!' : 'Copy code'}
                >
                    {copied ? (
                        <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Copied</span>
                        </>
                    ) : (
                        <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                        </>
                    )}
                </button>
            </div>
            <div className="rounded-b-lg overflow-hidden border border-border">
                {children}
            </div>
        </div>
    )
}
