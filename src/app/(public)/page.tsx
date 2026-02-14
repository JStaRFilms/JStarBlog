import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getAllPosts } from '@/features/posts/services/post.service'
import { PublicPostCard } from '@/features/posts/components/PublicPostCard'

const accentColors: Array<'cyan' | 'ruby' | 'film' | 'brass' | 'purple'> = [
    'cyan', 'ruby', 'film', 'brass', 'purple'
]

export default async function Home() {
    // Fetch published posts
    const { posts } = await getAllPosts({
        status: 'PUBLISHED',
        limit: 7,
        sortBy: 'publishedAt',
        sortOrder: 'desc',
    })

    // Separate featured post (first one) and recent posts
    const featuredPost = posts[0]
    const recentPosts = posts.slice(1, 7)

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <header className="relative pt-32 pb-20 overflow-hidden">
                {/* Floating Background Elements */}
                <div className="absolute inset-0 pointer-events-none">
                    {/* Saxophone */}
                    <div className="float-icon right-[15%] top-[20%] opacity-20" style={{ animationDelay: '0s' }}>
                        <svg className="sax-glow w-24 h-32 text-jstar-brass" viewBox="0 0 40 50" fill="currentColor">
                            <path d="M20 2c-1 0-2 .5-2 1.5v8c0 1 .5 2 1.5 2.5l3 1.5c1 .5 1.5 1.5 1.5 2.5v4c0 2-1 4-3 5l-4 2c-2 1-3 3-3 5v6c0 3 2 6 5 7.5 1.5.8 3 1.5 4.5 1.5h1c2 0 4-1.5 4-3.5V36c0-2-1-3.5-2.5-4.5L22 29c-1-.5-1.5-1.5-1.5-2.5v-3c0-1 .5-2 1.5-2.5l2-1c2-1 3.5-3 3.5-5v-5c0-2-1-3.5-2.5-4.5L22 3.5C21.5 2.5 20.5 2 20 2z" />
                            <circle cx="24" cy="44" r="3.5" />
                        </svg>
                    </div>

                    {/* Rubik's Cube */}
                    <div className="float-icon left-[10%] top-[25%] opacity-30" style={{ animationDuration: '8s' }}>
                        <div className="cube-scene">
                            <div className="cube">
                                <div className="cube__face cube__face--front">
                                    <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                                </div>
                                <div className="cube__face cube__face--back">
                                    <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                                </div>
                                <div className="cube__face cube__face--right">
                                    <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                                </div>
                                <div className="cube__face cube__face--left">
                                    <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                                </div>
                                <div className="cube__face cube__face--top">
                                    <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                                </div>
                                <div className="cube__face cube__face--bottom">
                                    <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Code */}
                    <div className="float-icon left-[20%] bottom-[20%] opacity-20 font-mono text-jstar-cyan text-4xl" style={{ animationDelay: '2s' }}>
                        <span className="opacity-50">{'</>'}</span>
                    </div>

                    {/* Film Strip */}
                    <div className="float-icon right-[25%] bottom-[15%] opacity-20" style={{ animationDelay: '1.5s' }}>
                        <div className="w-32 overflow-hidden transform -rotate-12">
                            <div className="film-strip">
                                <div className="film-frame bg-white/20"></div>
                                <div className="film-frame bg-white/10"></div>
                                <div className="film-frame bg-white/20"></div>
                                <div className="film-frame bg-white/10"></div>
                                <div className="film-frame bg-white/20"></div>
                                <div className="film-frame bg-white/10"></div>
                                <div className="film-frame bg-white/20"></div>
                                <div className="film-frame bg-white/10"></div>
                                <div className="film-frame bg-white/20"></div>
                                <div className="film-frame bg-white/10"></div>
                                <div className="film-frame bg-white/20"></div>
                                <div className="film-frame bg-white/10"></div>
                                <div className="film-frame bg-white/20"></div>
                                <div className="film-frame bg-white/10"></div>
                            </div>
                        </div>
                    </div>

                    {/* Music Notes */}
                    <div className="float-icon left-[50%] top-[15%]">
                        <span className="music-note" style={{ left: '0' }}>♪</span>
                        <span className="music-note" style={{ left: '20px', animationDelay: '1s' }}>♫</span>
                    </div>
                </div>

                <div className="relative z-10 container-prose text-center">
                    {/* Status Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-jstar-brass mb-6 hover:bg-white/10 transition-colors cursor-default">
                        <span className="w-2 h-2 rounded-full bg-jstar-cyan animate-pulse"></span>
                        OPEN TO COLLABORATION
                    </div>

                    {/* Headline */}
                    <h1 className="text-6xl md:text-7xl font-heading font-extrabold tracking-tight mb-6 leading-tight">
                        The Creative <br />
                        <span className="text-gradient">Constellation</span>
                    </h1>

                    {/* Subheadline */}
                    <p className="text-xl text-jstar-muted max-w-2xl mx-auto mb-10 font-light leading-relaxed">
                        Explorer of code, sound, and story. Documenting the journey through full-stack architecture, jazz
                        improvisation, and the art of the cube.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex items-center justify-center gap-4">
                        <Link
                            href="#featured"
                            className="px-8 py-3.5 bg-jstar-brass text-jstar-bg font-heading font-bold rounded-xl hover:shadow-[0_0_20px_rgba(212,168,67,0.4)] hover:-translate-y-1 transition-all"
                        >
                            Read Latest
                        </Link>
                        <Link
                            href="/about"
                            className="px-8 py-3.5 bg-jstar-surface border border-jstar-border text-jstar-text font-heading font-bold rounded-xl hover:bg-jstar-surface/80 hover:-translate-y-1 transition-all"
                        >
                            My Portfolio
                        </Link>
                    </div>
                </div>
            </header>

            {/* Featured Post */}
            <section id="featured" className="container-blog mb-20 relative z-10">
                <div className="flex items-end justify-between mb-8">
                    <h2 className="text-3xl font-heading font-bold flex items-center gap-3">
                        <span className="text-jstar-brass">★</span> Featured Story
                    </h2>
                </div>

                {featuredPost ? (
                    <PublicPostCard post={featuredPost} featured />
                ) : (
                    <article className="glass rounded-3xl overflow-hidden grid md:grid-cols-2 group cursor-pointer hover:border-jstar-brass/30 transition-all duration-500 shadow-2xl">
                        {/* Placeholder when no posts */}
                        <div className="relative h-64 md:h-auto overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-jstar-purple via-jstar-bg to-jstar-cyan opacity-80 mix-blend-overlay" />
                            <div className="absolute inset-0 bg-gradient-to-br from-jstar-purple/20 to-jstar-cyan/20" />
                        </div>
                        <div className="p-8 md:p-12 flex flex-col justify-center relative">
                            <h3 className="text-3xl md:text-4xl font-heading font-bold mb-4 leading-tight">
                                Coming Soon...
                            </h3>
                            <p className="text-jstar-muted text-lg leading-relaxed mb-8">
                                The first story is being crafted. Stay tuned for insights on code, creativity, and everything in between.
                            </p>
                        </div>
                    </article>
                )}
            </section>

            {/* Recent Posts */}
            <section className="container-blog mb-24 relative z-10">
                <div className="flex items-center justify-between mb-10">
                    <h2 className="text-2xl font-heading font-bold">Recent transmissions</h2>
                    <Link
                        href="/posts"
                        className="text-sm font-mono text-jstar-brass hover:text-white transition-colors flex items-center gap-2"
                    >
                        View archive
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                {recentPosts.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {recentPosts.map((post, index) => (
                            <PublicPostCard
                                key={post.id}
                                post={post}
                                accentColor={accentColors[index % accentColors.length]}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="glass rounded-xl p-12 text-center">
                        <p className="text-jstar-muted text-lg">
                            No posts yet. Check back soon for new content!
                        </p>
                    </div>
                )}
            </section>
        </div>
    )
}
