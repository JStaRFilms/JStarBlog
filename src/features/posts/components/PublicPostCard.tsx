import Link from 'next/link'
import Image from 'next/image'
import { format } from 'date-fns'
import { Clock, Eye } from 'lucide-react'
import type { PostWithRelations } from '@/features/posts/services/post.service'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface PublicPostCardProps {
    post: PostWithRelations
    /** Whether this is a featured post (larger display) */
    featured?: boolean
    /** Color accent for hover effects */
    accentColor?: 'cyan' | 'ruby' | 'film' | 'brass' | 'purple'
}

const accentColors = {
    cyan: 'hover:border-jstar-cyan/30 group-hover:text-jstar-cyan',
    ruby: 'hover:border-jstar-ruby/30 group-hover:text-jstar-ruby',
    film: 'hover:border-jstar-film/30 group-hover:text-jstar-film',
    brass: 'hover:border-jstar-brass/30 group-hover:text-jstar-brass',
    purple: 'hover:border-jstar-purple/30 group-hover:text-jstar-purple',
}

const tagColors = {
    cyan: 'text-jstar-cyan',
    ruby: 'text-jstar-ruby',
    film: 'text-jstar-film',
    brass: 'text-jstar-brass',
    purple: 'text-jstar-purple',
}

/**
 * Public-facing post card component for the blog listing.
 * Displays post image, title, excerpt, tags, date, and reading time.
 */
export function PublicPostCard({
    post,
    featured = false,
    accentColor = 'cyan'
}: PublicPostCardProps) {
    const publishedDate = post.publishedAt ? new Date(post.publishedAt) : new Date(post.createdAt)
    const formattedDate = format(publishedDate, 'MMM d, yyyy')

    // Get the first tag for the accent color badge
    const primaryTag = post.tags[0]?.tag
    const primaryCategory = post.categories[0]?.category

    if (featured) {
        return (
            <Link href={`/${post.slug}`} className="block">
                <article className="glass rounded-3xl overflow-hidden grid md:grid-cols-2 group cursor-pointer hover:border-jstar-brass/30 transition-all duration-500 shadow-2xl">
                    {/* Image Section */}
                    <div className="relative h-64 md:h-auto overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-jstar-purple via-jstar-bg to-jstar-cyan opacity-80 mix-blend-overlay" />
                        {post.coverImage ? (
                            <Image
                                src={post.coverImage}
                                alt={post.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-80"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        ) : (
                            <div className="absolute inset-0 bg-gradient-to-br from-jstar-purple/20 to-jstar-cyan/20" />
                        )}
                        {/* Tags */}
                        <div className="absolute top-6 left-6 flex gap-2 flex-wrap">
                            {post.tags.slice(0, 2).map(({ tag }) => (
                                <span
                                    key={tag.id}
                                    className="px-3 py-1 bg-black/60 backdrop-blur text-white text-xs font-mono rounded-full border border-white/10"
                                >
                                    {tag.name}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-8 md:p-12 flex flex-col justify-center relative">
                        {/* Meta */}
                        <div className="flex items-center gap-3 text-sm text-jstar-brass font-mono mb-4">
                            <time dateTime={publishedDate.toISOString()}>
                                {formattedDate}
                            </time>
                            <span className="w-1 h-1 rounded-full bg-white/20" />
                            <Clock className="w-4 h-4" />
                            <span>{post.readingTime} min read</span>
                        </div>

                        {/* Title */}
                        <h3 className="text-3xl md:text-4xl font-heading font-bold mb-4 leading-tight group-hover:text-jstar-brass transition-colors">
                            {post.title}
                        </h3>

                        {/* Excerpt */}
                        {post.excerpt && (
                            <p className="text-jstar-muted text-lg leading-relaxed mb-8 line-clamp-3">
                                {post.excerpt}
                            </p>
                        )}

                        {/* Category */}
                        {primaryCategory && (
                            <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-jstar-brass border-jstar-brass/30">
                                    {primaryCategory.name}
                                </Badge>
                            </div>
                        )}
                    </div>
                </article>
            </Link>
        )
    }

    // Regular post card
    return (
        <Link href={`/${post.slug}`} className="block h-full">
            <article className={cn(
                "glass rounded-xl overflow-hidden hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col h-full",
                accentColors[accentColor]
            )}>
                {/* Image Section */}
                <div className="h-48 bg-gradient-to-br from-jstar-surface to-black relative overflow-hidden">
                    {post.coverImage ? (
                        <Image
                            src={post.coverImage}
                            alt={post.title}
                            fill
                            className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    ) : (
                        <div className={cn(
                            "absolute inset-0 bg-gradient-to-br opacity-40",
                            accentColor === 'cyan' && 'from-jstar-cyan/20 to-black',
                            accentColor === 'ruby' && 'from-jstar-ruby/20 to-black',
                            accentColor === 'film' && 'from-jstar-film/20 to-black',
                            accentColor === 'brass' && 'from-jstar-brass/20 to-black',
                            accentColor === 'purple' && 'from-jstar-purple/20 to-black',
                        )} />
                    )}
                    {/* Primary Tag Badge */}
                    {primaryTag && (
                        <span className={cn(
                            "absolute top-4 left-4 bg-black/60 backdrop-blur border border-white/10 text-xs font-mono px-2 py-1 rounded",
                            tagColors[accentColor]
                        )}>
                            {primaryTag.name}
                        </span>
                    )}
                </div>

                {/* Content Section */}
                <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-heading font-bold mb-3 transition-colors line-clamp-2">
                        {post.title}
                    </h3>

                    {post.excerpt && (
                        <p className="text-sm text-jstar-muted mb-6 flex-1 line-clamp-2">
                            {post.excerpt}
                        </p>
                    )}

                    {/* Meta Footer */}
                    <div className="flex items-center justify-between text-xs text-jstar-muted border-t border-white/5 pt-4">
                        <time dateTime={publishedDate.toISOString()}>
                            {formattedDate}
                        </time>
                        <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {post.readingTime} min
                            </span>
                            {post.viewCount > 0 && (
                                <span className="flex items-center gap-1">
                                    <Eye className="w-3 h-3" />
                                    {post.viewCount}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </article>
        </Link>
    )
}
