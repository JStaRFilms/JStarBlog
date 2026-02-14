import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getTagBySlug } from '@/features/tags/services/tag.service'
import { getAllPosts } from '@/features/posts/services/post.service'
import { PublicPostCard } from '@/features/posts/components/PublicPostCard'

interface TagPageProps {
    params: Promise<{ slug: string }>
    searchParams: Promise<{ page?: string }>
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
    const { slug } = await params
    const tag = await getTagBySlug(slug)

    if (!tag) {
        return { title: 'Tag Not Found | J-Star Blog' }
    }

    return {
        title: `${tag.name} | J-Star Blog`,
        description: `Posts tagged with "${tag.name}"`,
    }
}

const accentColors: Array<'cyan' | 'ruby' | 'film' | 'brass' | 'purple'> = [
    'cyan', 'ruby', 'film', 'brass', 'purple'
]

/**
 * Tag filter page - displays all posts with a specific tag.
 */
export default async function TagPage({ params, searchParams }: TagPageProps) {
    const { slug } = await params
    const { page } = await searchParams
    const currentPage = parseInt(page || '1', 10)

    const tag = await getTagBySlug(slug)

    if (!tag) {
        notFound()
    }

    // Fetch posts with this tag
    const { posts, total, totalPages } = await getAllPosts({
        status: 'PUBLISHED',
        tagSlug: slug,
        page: currentPage,
        limit: 9,
        sortBy: 'publishedAt',
        sortOrder: 'desc',
    })

    const postCount = tag.posts.length

    return (
        <div className="container-blog py-12">
            {/* Back Link */}
            <Link
                href="/tags"
                className="inline-flex items-center gap-2 text-sm text-jstar-muted hover:text-jstar-brass transition-colors mb-8"
            >
                <ArrowLeft className="w-4 h-4" />
                All Tags
            </Link>

            {/* Tag Header */}
            <header className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <span className="text-jstar-brass text-3xl">#</span>
                    <h1 className="text-4xl font-heading font-bold">{tag.name}</h1>
                </div>
                <p className="text-jstar-muted text-lg">
                    {postCount} {postCount === 1 ? 'post' : 'posts'} tagged with &ldquo;{tag.name}&rdquo;
                </p>
            </header>

            {/* Posts Grid */}
            {posts.length > 0 ? (
                <>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        {posts.map((post, index) => (
                            <PublicPostCard
                                key={post.id}
                                post={post}
                                accentColor={accentColors[index % accentColors.length]}
                            />
                        ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex justify-center gap-2">
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                                <Link
                                    key={pageNum}
                                    href={`/tags/${slug}?page=${pageNum}`}
                                    className={`px-4 py-2 rounded-lg transition-colors ${pageNum === currentPage
                                        ? 'bg-jstar-brass text-jstar-bg font-bold'
                                        : 'glass hover:border-jstar-brass/30'
                                        }`}
                                >
                                    {pageNum}
                                </Link>
                            ))}
                        </div>
                    )}
                </>
            ) : (
                <div className="glass rounded-xl p-12 text-center">
                    <p className="text-jstar-muted text-lg">
                        No published posts with this tag yet.
                    </p>
                </div>
            )}
        </div>
    )
}