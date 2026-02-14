import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { format } from 'date-fns'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Clock, Eye, Calendar, Share2, Twitter, Linkedin, Facebook, Link as LinkIcon } from 'lucide-react'
import { getPostBySlug, getRelatedPosts } from '@/features/posts/services/post.service'
import { PostContent } from '@/features/posts/components/PostContent'
import { PublicPostCard } from '@/features/posts/components/PublicPostCard'
import { ViewCountIncrementer } from '@/features/posts/components/ViewCountIncrementer'
import { TableOfContents } from '@/features/posts/components/TableOfContents'
import { Badge } from '@/components/ui/badge'

interface PostPageProps {
    params: Promise<{ slug: string }>
}

// Generate static params for all published posts
export async function generateStaticParams() {
    // This would typically fetch all post slugs
    // For now, return empty array as we'll use ISR
    return []
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
    const { slug } = await params
    const post = await getPostBySlug(slug)

    if (!post) {
        return {
            title: 'Post Not Found',
        }
    }

    const ogImage = post.coverImage || '/og-default.png'
    const description = post.excerpt || `Read ${post.title} on J-Star Blog`

    return {
        title: post.title,
        description,
        openGraph: {
            title: post.title,
            description,
            type: 'article',
            publishedTime: post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined,
            modifiedTime: new Date(post.updatedAt).toISOString(),
            authors: ['John Star'],
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: post.title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description,
            images: [ogImage],
        },
    }
}

export default async function PostPage({ params }: PostPageProps) {
    const { slug } = await params
    const post = await getPostBySlug(slug)

    if (!post || post.status !== 'PUBLISHED') {
        notFound()
    }

    // Fetch related posts
    const relatedPosts = await getRelatedPosts(post.id, 3)

    const publishedDate = post.publishedAt ? new Date(post.publishedAt) : new Date(post.createdAt)
    const formattedDate = format(publishedDate, 'MMMM d, yyyy')

    return (
        <article className="min-h-screen">
            {/* View count incrementer - client component */}
            <ViewCountIncrementer postId={post.id} />

            {/* Hero Section with Cover Image */}
            <header className="relative">
                {/* Cover Image */}
                {post.coverImage && (
                    <div className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden">
                        <Image
                            src={post.coverImage}
                            alt={post.title}
                            fill
                            className="object-cover"
                            priority
                            sizes="100vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-jstar-bg via-jstar-bg/50 to-transparent" />
                    </div>
                )}

                {/* Post Header */}
                <div className={`${post.coverImage ? 'absolute bottom-0 left-0 right-0' : 'pt-20'} container-blog pb-8`}>
                    {/* Back Link */}
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-jstar-muted hover:text-jstar-brass transition-colors mb-6"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to posts
                    </Link>

                    {/* Tags */}
                    {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                            {post.tags.map(({ tag }) => (
                                <Link key={tag.id} href={`/tags/${tag.slug}`}>
                                    <Badge variant="outline" className="text-jstar-brass border-jstar-brass/30 hover:bg-jstar-brass/10">
                                        {tag.name}
                                    </Badge>
                                </Link>
                            ))}
                        </div>
                    )}

                    {/* Title */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6">
                        {post.title}
                    </h1>

                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-4 text-jstar-muted">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <time dateTime={publishedDate.toISOString()}>{formattedDate}</time>
                        </div>
                        <span className="w-1 h-1 rounded-full bg-jstar-muted" />
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{post.readingTime} min read</span>
                        </div>
                        <span className="w-1 h-1 rounded-full bg-jstar-muted" />
                        <div className="flex items-center gap-2">
                            <Eye className="w-4 h-4" />
                            <span>{post.viewCount} views</span>
                        </div>
                    </div>

                    {/* Categories */}
                    {post.categories.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-4">
                            {post.categories.map(({ category }) => (
                                <Link key={category.id} href={`/categories/${category.slug}`}>
                                    <Badge className="bg-jstar-purple/20 text-jstar-purple hover:bg-jstar-purple/30">
                                        {category.name}
                                    </Badge>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </header>

            {/* Post Content */}
            <div className="container-blog py-12">
                <div className="grid lg:grid-cols-[1fr_250px] gap-12">
                    {/* Main Content */}
                    <div>
                        <PostContent content={post.content as never} />

                        {/* Share Section */}
                        <div className="mt-12 pt-8 border-t border-jstar-border">
                            <div className="flex items-center justify-between flex-wrap gap-4">
                                <div className="flex items-center gap-2">
                                    <Share2 className="w-5 h-5 text-jstar-muted" />
                                    <span className="text-jstar-muted font-medium">Share this article</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <ShareButton platform="twitter" url={`/${post.slug}`} title={post.title} />
                                    <ShareButton platform="linkedin" url={`/${post.slug}`} title={post.title} />
                                    <ShareButton platform="facebook" url={`/${post.slug}`} title={post.title} />
                                    <CopyLinkButton url={`/${post.slug}`} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className="hidden lg:block">
                        <div className="sticky top-24 space-y-8">
                            {/* Table of Contents */}
                            <TableOfContents content={post.content as never} />

                            {/* Author Card */}
                            <div className="glass rounded-xl p-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-jstar-brass to-jstar-purple p-[2px]">
                                        <div className="w-full h-full rounded-full bg-jstar-surface flex items-center justify-center font-heading font-bold">
                                            JS
                                        </div>
                                    </div>
                                    <div>
                                        <p className="font-bold text-jstar-text">John Star</p>
                                        <p className="text-xs text-jstar-muted font-mono">Full Stack Architect</p>
                                    </div>
                                </div>
                                <p className="text-sm text-jstar-muted">
                                    Building creative solutions at the intersection of code, music, and puzzles.
                                </p>
                            </div>

                            {/* Tags */}
                            {post.tags.length > 0 && (
                                <div className="glass rounded-xl p-6">
                                    <h3 className="font-heading font-bold mb-4">Tags</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {post.tags.map(({ tag }) => (
                                            <Link key={tag.id} href={`/tags/${tag.slug}`}>
                                                <Badge variant="outline" className="hover:bg-jstar-brass/10">
                                                    {tag.name}
                                                </Badge>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </aside>
                </div>
            </div>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
                <section className="container-blog py-12 border-t border-jstar-border">
                    <h2 className="text-2xl font-heading font-bold mb-8">Related Posts</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {relatedPosts.map((relatedPost, index) => (
                            <PublicPostCard
                                key={relatedPost.id}
                                post={relatedPost}
                                accentColor={['cyan', 'ruby', 'film', 'brass', 'purple'][index % 5] as 'cyan' | 'ruby' | 'film' | 'brass' | 'purple'}
                            />
                        ))}
                    </div>
                </section>
            )}
        </article>
    )
}

// Share button component (client-side)
function ShareButton({
    platform,
    url,
    title
}: {
    platform: 'twitter' | 'linkedin' | 'facebook'
    url: string
    title: string
}) {
    const shareUrls = {
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(`https://jstar.blog${url}`)}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://jstar.blog${url}`)}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://jstar.blog${url}`)}`,
    }

    const icons = {
        twitter: Twitter,
        linkedin: Linkedin,
        facebook: Facebook,
    }

    const Icon = icons[platform]

    return (
        <a
            href={shareUrls[platform]}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-jstar-surface hover:bg-jstar-brass/20 transition-colors"
        >
            <Icon className="w-5 h-5" />
        </a>
    )
}

function CopyLinkButton({ url: _url }: { url: string }) {
    // This would be a client component in reality, but for SSR we'll just show the button
    return (
        <button
            className="p-2 rounded-lg bg-jstar-surface hover:bg-jstar-brass/20 transition-colors"
            title="Copy link"
        >
            <LinkIcon className="w-5 h-5" />
        </button>
    )
}
