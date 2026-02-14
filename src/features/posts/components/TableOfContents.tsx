'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { cn } from '@/lib/utils'
import type { JSONContent } from '@tiptap/core'

interface TOCItem {
    id: string
    text: string
    level: number
}

interface TableOfContentsProps {
    /** TipTap JSON content to extract headings from */
    content: JSONContent | null
    /** Additional CSS classes */
    className?: string
}

/**
 * Extract headings from TipTap JSON content
 */
function extractHeadings(content: JSONContent | null): TOCItem[] {
    if (!content || !content.content) return []

    const headings: TOCItem[] = []
    let headingIndex = 0

    function traverse(nodes: JSONContent['content']) {
        if (!nodes) return

        for (const node of nodes) {
            if (node.type === 'heading' && node.attrs?.level) {
                const text = extractText(node)
                if (text.trim()) {
                    headings.push({
                        id: `heading-${headingIndex++}`,
                        text: text.trim(),
                        level: node.attrs.level as number,
                    })
                }
            }

            if (node.content) {
                traverse(node.content)
            }
        }
    }

    traverse(content.content)
    return headings
}

/**
 * Extract plain text from a node
 */
function extractText(node: JSONContent): string {
    if (!node.content) return ''

    return node.content
        .map(child => child.text || '')
        .join('')
}

/**
 * Table of Contents component for blog posts.
 * 
 * Features:
 * - Extracts headings from TipTap JSON
 * - Sticky sidebar positioning
 * - Smooth scroll to heading on click
 * - Highlights current section using IntersectionObserver
 */
export function TableOfContents({ content, className }: TableOfContentsProps) {
    const headings = useMemo(() => extractHeadings(content), [content])
    const [activeId, setActiveId] = useState<string | null>(null)

    // Scroll to heading
    const scrollToHeading = useCallback((id: string) => {
        const element = document.getElementById(id)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }, [])

    // Set up IntersectionObserver to highlight current section
    useEffect(() => {
        if (headings.length === 0) return

        const observer = new IntersectionObserver(
            (entries) => {
                // Find the first intersecting entry
                const intersecting = entries.find(entry => entry.isIntersecting)
                if (intersecting) {
                    setActiveId(intersecting.target.id)
                }
            },
            {
                rootMargin: '-80px 0px -80% 0px',
                threshold: 0,
            }
        )

        // Observe all heading elements
        headings.forEach((heading) => {
            const element = document.getElementById(heading.id)
            if (element) {
                observer.observe(element)
            }
        })

        return () => observer.disconnect()
    }, [headings])

    // Add IDs to heading elements in the DOM
    useEffect(() => {
        if (headings.length === 0) return

        // Find all heading elements in the prose content
        const proseContainer = document.querySelector('.prose-jstar')
        if (!proseContainer) return

        const headingElements = proseContainer.querySelectorAll('h1, h2, h3')
        headingElements.forEach((element, index) => {
            if (headings[index]) {
                element.id = headings[index].id
            }
        })
    }, [headings])

    if (headings.length === 0) {
        return null
    }

    return (
        <nav className={cn('toc-container', className)}>
            <div className="sticky top-24">
                <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">
                    On This Page
                </h4>
                <ul className="space-y-2">
                    {headings.map((heading) => (
                        <li key={heading.id}>
                            <button
                                onClick={() => scrollToHeading(heading.id)}
                                className={cn(
                                    'text-sm text-left w-full py-1 px-2 rounded transition-colors',
                                    'hover:bg-accent hover:text-accent-foreground',
                                    heading.level === 1 && 'font-medium',
                                    heading.level === 2 && 'pl-4',
                                    heading.level === 3 && 'pl-6 text-xs',
                                    activeId === heading.id
                                        ? 'text-primary bg-primary/10'
                                        : 'text-muted-foreground'
                                )}
                            >
                                {heading.text}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    )
}

/**
 * Simple TOC for server-side rendering (no interactivity)
 */
export function TableOfContentsStatic({ content, className }: TableOfContentsProps) {
    const headings = useMemo(() => extractHeadings(content), [content])

    if (headings.length === 0) {
        return null
    }

    return (
        <nav className={cn('toc-container', className)}>
            <div className="sticky top-24">
                <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">
                    On This Page
                </h4>
                <ul className="space-y-2">
                    {headings.map((heading, index) => (
                        <li key={index}>
                            <a
                                href={`#${heading.id}`}
                                className={cn(
                                    'text-sm block py-1 px-2 rounded transition-colors',
                                    'hover:bg-accent hover:text-accent-foreground',
                                    heading.level === 1 && 'font-medium',
                                    heading.level === 2 && 'pl-4',
                                    heading.level === 3 && 'pl-6 text-xs',
                                    'text-muted-foreground'
                                )}
                            >
                                {heading.text}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    )
}

export default TableOfContents
