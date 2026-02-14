'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import type { SlashCommandItem } from '../types'
import { cn } from '@/lib/utils'

interface SlashCommandProps {
    items: SlashCommandItem[]
    command: (item: SlashCommandItem) => void
    query: string
}

/**
 * Slash command dropdown component.
 * Renders a list of commands filtered by the query string.
 */
export function SlashCommand({ items, command, query }: SlashCommandProps) {
    const [selectedIndex, setSelectedIndex] = useState(0)
    const containerRef = useRef<HTMLDivElement>(null)

    const filteredItems = items.filter((item) => {
        const searchQuery = query.toLowerCase()
        const titleMatch = item.title.toLowerCase().includes(searchQuery)
        const keywordMatch = item.keywords?.some((keyword) =>
            keyword.toLowerCase().includes(searchQuery)
        )
        return titleMatch || keywordMatch
    })

    useEffect(() => {
        setSelectedIndex(0)
    }, [query])

    useEffect(() => {
        if (containerRef.current) {
            const selectedElement = containerRef.current.querySelector(
                `[data-index="${selectedIndex}"]`
            )
            if (selectedElement) {
                selectedElement.scrollIntoView({ block: 'nearest' })
            }
        }
    }, [selectedIndex])

    const handleKeyDown = useCallback((event: KeyboardEvent) => {
        if (event.key === 'ArrowUp') {
            event.preventDefault()
            setSelectedIndex((prev) =>
                prev > 0 ? prev - 1 : filteredItems.length - 1
            )
        } else if (event.key === 'ArrowDown') {
            event.preventDefault()
            setSelectedIndex((prev) =>
                prev < filteredItems.length - 1 ? prev + 1 : 0
            )
        } else if (event.key === 'Enter') {
            event.preventDefault()
            if (filteredItems[selectedIndex]) {
                command(filteredItems[selectedIndex])
            }
        } else if (event.key === 'Escape') {
            event.preventDefault()
            // Close the command palette
        }
    }, [filteredItems, selectedIndex, command])

    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown)
        return () => document.removeEventListener('keydown', handleKeyDown)
    }, [handleKeyDown])

    if (filteredItems.length === 0) {
        return (
            <div className="rounded-lg border bg-background p-2 shadow-lg">
                <p className="text-sm text-muted-foreground">No results found</p>
            </div>
        )
    }

    return (
        <div
            ref={containerRef}
            className="max-h-80 w-60 overflow-y-auto rounded-lg border bg-background shadow-lg"
        >
            <div className="p-1">
                {filteredItems.map((item, index) => (
                    <button
                        key={item.id}
                        data-index={index}
                        onClick={() => command(item)}
                        className={cn(
                            'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm',
                            index === selectedIndex
                                ? 'bg-accent text-accent-foreground'
                                : 'hover:bg-accent/50'
                        )}
                    >
                        {item.icon && (
                            <span className="flex-shrink-0 text-muted-foreground">
                                {item.icon}
                            </span>
                        )}
                        <div className="flex-1">
                            <div className="font-medium">{item.title}</div>
                            {item.description && (
                                <div className="text-xs text-muted-foreground">
                                    {item.description}
                                </div>
                            )}
                        </div>
                    </button>
                ))}
            </div>
        </div>
    )
}
