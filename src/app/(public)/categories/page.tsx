import Link from 'next/link'
import { Metadata } from 'next'
import { getAllCategories } from '@/features/categories/services/category.service'

export const metadata: Metadata = {
    title: 'Categories | J-Star Blog',
    description: 'Browse all categories and discover content by topic',
}

/**
 * Categories index page - displays all categories with post counts.
 */
export default async function CategoriesPage() {
    const categories = await getAllCategories()

    // Sort by post count (descending)
    const sortedCategories = [...categories].sort((a, b) => b._count.posts - a._count.posts)

    return (
        <div className="container-blog py-12">
            {/* Header */}
            <header className="mb-12">
                <h1 className="text-4xl font-heading font-bold mb-4">
                    Categories
                </h1>
                <p className="text-jstar-muted text-lg max-w-2xl">
                    Browse content by category. Each category groups related posts together.
                </p>
            </header>

            {/* Categories Grid */}
            {sortedCategories.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sortedCategories.map((category) => (
                        <Link
                            key={category.id}
                            href={`/categories/${category.slug}`}
                            className="group"
                        >
                            <article className="glass rounded-xl p-6 hover:border-jstar-brass/30 transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                                <h2 className="text-xl font-heading font-bold mb-2 group-hover:text-jstar-brass transition-colors">
                                    {category.name}
                                </h2>
                                {category.description && (
                                    <p className="text-jstar-muted text-sm mb-4 flex-1 line-clamp-2">
                                        {category.description}
                                    </p>
                                )}
                                <div className="flex items-center justify-between text-xs text-jstar-muted border-t border-white/5 pt-4">
                                    <span className="font-mono">
                                        {category._count.posts} {category._count.posts === 1 ? 'post' : 'posts'}
                                    </span>
                                    <span className="text-jstar-brass group-hover:translate-x-1 transition-transform">
                                        Explore
                                    </span>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="glass rounded-xl p-12 text-center">
                    <p className="text-jstar-muted text-lg">
                        No categories yet. Check back soon!
                    </p>
                </div>
            )}
        </div>
    )
}