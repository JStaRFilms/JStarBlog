import { NextResponse } from 'next/server'
import { db } from '@/lib/prisma'
import { PostStatus } from '@prisma/client'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
const SITE_TITLE = 'J-Star Blog'
const SITE_DESCRIPTION = 'A modern blog built with Next.js'

/**
 * Escape XML special characters
 * Note: Apostrophe is not escaped as it is optional in XML 1.0
 */
function escapeXml(str: string): string {
    return str
        .replace(/&/g, '&')
        .replace(/</g, '<')
        .replace(/>/g, '>')
        .replace(/"/g, '"')
}

/**
 * Format date for RSS (RFC 822)
 */
function formatRfc822Date(date: Date): string {
    return date.toUTCString()
}

/**
 * Generate RSS 2.0 XML feed
 */
function generateRssXml(posts: Array<{
    id: string
    title: string
    slug: string
    excerpt: string | null
    publishedAt: Date | null
    createdAt: Date
    categories: Array<{ category: { name: string } }>
}>): string {
    const items = posts.map(post => {
        const postUrl = `${SITE_URL}/${post.slug}`
        const pubDate = post.publishedAt || post.createdAt
        const firstCategory = post.categories[0]?.category.name
        const categoryXml = firstCategory
            ? `<category>${escapeXml(firstCategory)}</category>`
            : ''

        return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${postUrl}</link>
      <description>${escapeXml(post.excerpt || '')}</description>
      <pubDate>${formatRfc822Date(pubDate)}</pubDate>
      <guid isPermaLink="true">${postUrl}</guid>
      ${categoryXml}
    </item>`
    }).join('')

    return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_TITLE)}</title>
    <link>${SITE_URL}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>en-us</language>
    <lastBuildDate>${formatRfc822Date(new Date())}</lastBuildDate>
    <atom:link href="${SITE_URL}/api/feed" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`
}

export async function GET() {
    try {
        // Fetch published posts with categories
        const posts = await db.post.findMany({
            where: {
                status: PostStatus.PUBLISHED,
                publishedAt: { not: null },
            },
            select: {
                id: true,
                title: true,
                slug: true,
                excerpt: true,
                publishedAt: true,
                createdAt: true,
                categories: {
                    select: {
                        category: {
                            select: {
                                name: true,
                            },
                        },
                    },
                    take: 1,
                },
            },
            orderBy: {
                publishedAt: 'desc',
            },
            take: 50, // Limit to 50 most recent posts
        })

        const xml = generateRssXml(posts)

        return new NextResponse(xml, {
            status: 200,
            headers: {
                'Content-Type': 'application/xml; charset=utf-8',
                'Cache-Control': 'public, max-age=3600, s-maxage=3600', // Cache for 1 hour
            },
        })
    } catch (error) {
        console.error('Error generating RSS feed:', error)
        return new NextResponse('Error generating RSS feed', { status: 500 })
    }
}