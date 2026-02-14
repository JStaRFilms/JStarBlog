'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface SearchBarProps {
    /** Placeholder text for the search input */
    placeholder?: string
    /** Additional CSS classes */
    className?: string
    /** URL param name for the search query */
    queryParam?: string
    /** Debounce delay in milliseconds */
    debounceMs?: number
    /** Base path for navigation (e.g., '/posts' or '/') */
    basePath?: string
}

/**
 * Search bar component with debounced input and URL state management.
 * Updates the URL with the search query for shareable links and browser history.
 */
export function SearchBar({
    placeholder = 'Search posts...',
    className,
    queryParam = 'q',
    debounceMs = 300,
    basePath = '/',
}: SearchBarProps) {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [value, setValue] = useState(searchParams.get(queryParam) || '')
    const [isFocused, setIsFocused] = useState(false)

    // Sync value with URL params on mount and when URL changes
    useEffect(() => {
        const urlQuery = searchParams.get(queryParam) || ''
        if (urlQuery !== value) {
            setValue(urlQuery)
        }
    }, [searchParams, queryParam])

    // Debounced navigation
    const updateUrl = useCallback(
        (query: string) => {
            const params = new URLSearchParams(searchParams.toString())

            if (query) {
                params.set(queryParam, query)
            } else {
                params.delete(queryParam)
            }

            // Reset to page 1 when searching
            params.delete('page')

            const newUrl = params.toString()
                ? `${basePath}?${params.toString()}`
                : basePath

            router.push(newUrl, { scroll: false })
        },
        [router, searchParams, queryParam, basePath]
    )

    // Debounce effect
    useEffect(() => {
        const timer = setTimeout(() => {
            updateUrl(value)
        }, debounceMs)

        return () => clearTimeout(timer)
    }, [value, debounceMs, updateUrl])

    const handleClear = () => {
        setValue('')
    }

    return (
        <div className={cn('relative', className)}>
            <div
                className={cn(
                    'relative flex items-center transition-all duration-200',
                    isFocused && 'ring-2 ring-jstar-brass/30'
                )}
            >
                <Search
                    className={cn(
                        'absolute left-3 h-4 w-4 transition-colors',
                        isFocused ? 'text-jstar-brass' : 'text-jstar-muted'
                    )}
                />
                <Input
                    type="text"
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className="pl-10 pr-10 bg-jstar-surface border-jstar-border focus:border-jstar-brass/50 focus:ring-0"
                />
                {value && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleClear}
                        className="absolute right-1 h-7 w-7 p-0 hover:bg-jstar-surface/80"
                    >
                        <X className="h-3 w-3" />
                        <span className="sr-only">Clear search</span>
                    </Button>
                )}
            </div>
        </div>
    )
}