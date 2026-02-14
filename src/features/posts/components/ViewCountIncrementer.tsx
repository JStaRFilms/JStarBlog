'use client'

import { useEffect } from 'react'

interface ViewCountIncrementerProps {
    postId: string
}

/**
 * Client component that increments the view count when mounted.
 * Uses the /api/posts/[id]/views endpoint.
 */
export function ViewCountIncrementer({ postId }: ViewCountIncrementerProps) {
    useEffect(() => {
        // Increment view count on mount
        fetch(`/api/posts/${postId}/views`, {
            method: 'POST',
        }).catch((error) => {
            // Silently fail - view count is not critical
            console.error('Failed to increment view count:', error)
        })
    }, [postId])

    return null
}
