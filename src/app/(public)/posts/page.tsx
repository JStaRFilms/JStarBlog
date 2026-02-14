import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Suspense } from 'react'
import { getAllPosts } from '@/features/posts/services/post.service'
import { PublicPostCard } from '@/features/posts/components/PublicPostCard'
import { SearchBar } from '@/features/search'

export const metadata: Metadata = {
    title: 'All Posts | J-Star Blog',
    description: 'Browse all posts with search and filter capabilities',
}

/**
 * Posts listing page with search support.
 * Uses URL state for search query via nuqs.
 */
export default async function PostsPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string; page?: string }>
}) {
    const { q, page } = await searchParams
    const currentPage = parseInt(page || '1', 10)

    const { posts, total, totalPages } = await getAllPosts({
        status: 'PUBLISHED',
        search: q,
        page: currentPage,
        limit: 9,
        sortBy: 'publishedAt',
        sortOrder: 'desc',
    })

    return (
        <div className="container-blog py-12">
            {/* Back Link */}
            <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm text-jstar-muted hover:text-jstar-brass transition-colors mb-8"
            >
                <ArrowLeft className="w-4 h-4" />
                Home
            </Link>

            {/* Header */}
            <header className="mb-8">
                <h1 className="text-4xl font-heading font-bold mb-4">
                    {q ? `Search: "${q}"` : 'All Posts'}
                </h1>
                <p className="text-jstar-muted text-lg">
                    {q
                        ? `Found ${total} ${total === 1 ? 'result' : 'results'}`
                        : 'Browse all published posts'
                    }
                </p>
            </header>

            {/* Search Bar */}
            <div className="mb-8">
                <Suspense fallback={<div className="h-10 bg-jstar-surface rounded-lg animate-pulse" />}>
                    <SearchBar
                        placeholder="Search posts by title, excerpt..."
                        basePath="/posts"
                    />
                </Suspense>
            </div>

            {/* Posts Grid */}
            {posts.length > 0 ? (
                <>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        {posts.map((post, index) => {
                            const accentColors: Array<'cyan' | 'ruby' | 'film' | 'brass' | 'purple'> = [
                                'cyan', 'ruby', 'film', 'brass', 'purple'
                            ]
                            return (
                                <PublicPostCard
                                    key={post.id}
                                    post={post}
                                    accentColor={accentColors[index % accentColors.length]}
                                />
                            )
                        })}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex justify-center gap-2">
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                                <Link
                                    key={pageNum}
                                    href={`/posts?${q ? `q=${q}&` : ''}page=${pageNum}`}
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
                    <p className="text-jstar-muted text-lg mb-4">
                        {q
                            ? `No posts found matching "${q}"`
                            : 'No posts yet. Check back soon!'
                        }
                    </p>
                    {q && (
                        <Link
                            href="/posts"
                            className="text-jstar-brass hover:text-white transition-colors"
                        >
                            Clear search
                        </Link>
                    )}
                </div>
            )}
        </div>
    )
}