import Link from 'next/link'
import { Metadata } from 'next'
import { getAllTags } from '@/features/tags/services/tag.service'

export const metadata: Metadata = {
    title: 'Tags | J-Star Blog',
    description: 'Browse all tags and discover content by topic',
}

/**
 * Tags index page - displays all tags with post counts in a grid layout.
 */
export default async function TagsPage() {
    const tags = await getAllTags()

    // Sort by post count (descending) for popular tags first
    const sortedTags = [...tags].sort((a, b) => b._count.posts - a._count.posts)

    // Get max count for sizing
    const maxCount = Math.max(...tags.map(t => t._count.posts), 1)

    return (
        <div className="container-blog py-12">
            {/* Header */}
            <header className="mb-12">
                <h1 className="text-4xl font-heading font-bold mb-4">
                    <span className="text-jstar-brass">#</span> Tags
                </h1>
                <p className="text-jstar-muted text-lg max-w-2xl">
                    Explore content by topic. Click on any tag to see all related posts.
                </p>
            </header>

            {/* Tags Grid */}
            {sortedTags.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {sortedTags.map((tag) => {
                        // Calculate relative size based on post count
                        const relativeSize = tag._count.posts / maxCount
                        const sizeClass = relativeSize > 0.7
                            ? 'text-lg'
                            : relativeSize > 0.4
                                ? 'text-base'
                                : 'text-sm'

                        return (
                            <Link
                                key={tag.id}
                                href={`/tags/${tag.slug}`}
                                className="group"
                            >
                                <div className="glass rounded-xl p-4 hover:border-jstar-brass/30 transition-all duration-300 hover:-translate-y-1 h-full flex flex-col items-center justify-center text-center">
                                    <span className={`font-mono font-bold text-jstar-brass group-hover:text-white transition-colors ${sizeClass}`}>
                                        {tag.name}
                                    </span>
                                    <span className="text-xs text-jstar-muted mt-1">
                                        {tag._count.posts} {tag._count.posts === 1 ? 'post' : 'posts'}
                                    </span>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            ) : (
                <div className="glass rounded-xl p-12 text-center">
                    <p className="text-jstar-muted text-lg">
                        No tags yet. Check back soon!
                    </p>
                </div>
            )}

            {/* Tag Cloud Alternative View */}
            {sortedTags.length > 0 && (
                <section className="mt-16">
                    <h2 className="text-2xl font-heading font-bold mb-6">
                        Tag Cloud
                    </h2>
                    <div className="glass rounded-xl p-8 flex flex-wrap gap-3 justify-center items-center">
                        {sortedTags.map((tag) => {
                            const relativeSize = tag._count.posts / maxCount
                            const fontSize = 0.875 + relativeSize * 0.75 // 0.875rem to 1.625rem

                            return (
                                <Link
                                    key={tag.id}
                                    href={`/tags/${tag.slug}`}
                                    className="inline-block px-3 py-1 rounded-full bg-jstar-surface border border-jstar-border hover:border-jstar-brass/50 hover:text-jstar-brass transition-all duration-200 hover:scale-105"
                                    style={{ fontSize: `${fontSize}rem` }}
                                >
                                    {tag.name}
                                </Link>
                            )
                        })}
                    </div>
                </section>
            )}
        </div>
    )
}