import { NextResponse } from 'next/server'
import { incrementViewCount } from '@/features/posts/services/post.service'

export async function POST(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
        const post = await incrementViewCount(id)
        return NextResponse.json({ viewCount: post.viewCount })
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to increment view count'
        return NextResponse.json({ error: message }, { status: 500 })
    }
}