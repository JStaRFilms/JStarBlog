import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getCategoryBySlug } from '@/features/categories/services/category.service'
import { getAllPosts } from '@/features/posts/services/post.service'
import { PublicPostCard } from '@/features/posts/components/PublicPostCard'

interface CategoryPageProps {
    params: Promise<{ slug: string }>
    searchParams: Promise<{ page?: string }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const { slug } = await params
    const category = await getCategoryBySlug(slug)

    if (!category) {
        return { title: 'Category Not Found | J-Star Blog' }
    }

    return {
        title: `${category.name} | J-Star Blog`,
        description: category.description || `Posts in the "${category.name}" category`,
    }
}

const accentColors: Array<'cyan' | 'ruby' | 'film' | 'brass' | 'purple'> = [
    'cyan', 'ruby', 'film', 'brass', 'purple'
]

/**
 * Category filter page - displays all posts in a specific category.
 */
export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
    const { slug } = await params
    const { page } = await searchParams
    const currentPage = parseInt(page || '1', 10)

    const category = await getCategoryBySlug(slug)

    if (!category) {
        notFound()
    }

    // Fetch posts with this category
    const { posts, totalPages } = await getAllPosts({
        status: 'PUBLISHED',
        categorySlug: slug,
        page: currentPage,
        limit: 9,
        sortBy: 'publishedAt',
        sortOrder: 'desc',
    })

    const postCount = category.posts.length

    return (
        <div className="container-blog py-12">
            {/* Back Link */}
            <Link
                href="/categories"
                className="inline-flex items-center gap-2 text-sm text-jstar-muted hover:text-jstar-brass transition-colors mb-8"
            >
                <ArrowLeft className="w-4 h-4" />
                All Categories
            </Link>

            {/* Category Header */}
            <header className="mb-12">
                <h1 className="text-4xl font-heading font-bold mb-4">{category.name}</h1>
                {category.description && (
                    <p className="text-jstar-muted text-lg max-w-2xl mb-4">
                        {category.description}
                    </p>
                )}
                <p className="text-jstar-brass text-sm font-mono">
                    {postCount} {postCount === 1 ? 'post' : 'posts'}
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
                                    href={`/categories/${slug}?page=${pageNum}`}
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
                        No published posts in this category yet.
                    </p>
                </div>
            )}
        </div>
    )
}