import Link from 'next/link'
import { ArrowRight, Clock, Calendar, Star } from 'lucide-react'

export default function Home() {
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
                        <span className="opacity-50">&lt;/&gt;</span>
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

                <article className="glass rounded-3xl overflow-hidden grid md:grid-cols-2 group cursor-pointer hover:border-jstar-brass/30 transition-all duration-500 shadow-2xl">
                    {/* Image */}
                    <div className="relative h-64 md:h-auto overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-jstar-purple via-jstar-bg to-jstar-cyan opacity-80 mix-blend-overlay"></div>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop"
                            alt="Featured"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-80"
                        />
                        {/* Tags */}
                        <div className="absolute top-6 left-6 flex gap-2">
                            <span className="px-3 py-1 bg-black/60 backdrop-blur text-white text-xs font-mono rounded-full border border-white/10">code</span>
                            <span className="px-3 py-1 bg-black/60 backdrop-blur text-white text-xs font-mono rounded-full border border-white/10">music</span>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 md:p-12 flex flex-col justify-center relative">
                        {/* Star decoration */}
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Star className="w-32 h-32" />
                        </div>

                        {/* Meta */}
                        <div className="flex items-center gap-3 text-sm text-jstar-brass font-mono mb-4">
                            <Calendar className="w-4 h-4" />
                            <span>Feb 12, 2026</span>
                            <span className="w-1 h-1 rounded-full bg-white/20"></span>
                            <Clock className="w-4 h-4" />
                            <span>12 min read</span>
                        </div>

                        {/* Title */}
                        <h3 className="text-3xl md:text-4xl font-heading font-bold mb-4 leading-tight group-hover:text-jstar-brass transition-colors">
                            Algorithmic Jazz: Chaos Theory in React State Management
                        </h3>

                        {/* Excerpt */}
                        <p className="text-jstar-muted text-lg leading-relaxed mb-8">
                            How improvisational techniques can help us build more resilient, adaptive UI systems. Moving beyond
                            rigid state machines into fluid, responsive interfaces.
                        </p>

                        {/* Author */}
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-jstar-brass to-jstar-purple p-[2px]">
                                <div className="w-full h-full rounded-full bg-jstar-surface flex items-center justify-center font-heading font-bold text-xs">
                                    JS
                                </div>
                            </div>
                            <div>
                                <p className="text-sm font-bold text-jstar-text">John Star</p>
                                <p className="text-xs text-jstar-muted font-mono">Full Stack Architect</p>
                            </div>
                        </div>
                    </div>
                </article>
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

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Post Card 1 */}
                    <article className="glass rounded-xl overflow-hidden hover:-translate-y-2 hover:shadow-xl hover:border-jstar-cyan/30 transition-all duration-300 group cursor-pointer flex flex-col h-full">
                        <div className="h-48 bg-gradient-to-br from-jstar-cyan/20 to-black relative overflow-hidden">
                            <div
                                className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-110 transition-transform duration-700"
                            ></div>
                            <span className="absolute top-4 left-4 bg-black/60 backdrop-blur border border-white/10 text-jstar-cyan text-xs font-mono px-2 py-1 rounded">code</span>
                        </div>
                        <div className="p-6 flex flex-col flex-1">
                            <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-jstar-cyan transition-colors">
                                The Perfect Terminal Setup
                            </h3>
                            <p className="text-sm text-jstar-muted mb-6 flex-1">
                                Configuring Zsh, tmux, and Neovim for maximum flow state productivity.
                            </p>
                            <div className="flex items-center justify-between text-xs text-jstar-muted border-t border-white/5 pt-4">
                                <span>Feb 10, 2026</span>
                                <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" /> 5 min
                                </span>
                            </div>
                        </div>
                    </article>

                    {/* Post Card 2 */}
                    <article className="glass rounded-xl overflow-hidden hover:-translate-y-2 hover:shadow-xl hover:border-jstar-ruby/30 transition-all duration-300 group cursor-pointer flex flex-col h-full">
                        <div className="h-48 bg-gradient-to-br from-jstar-ruby/20 to-black relative overflow-hidden">
                            <div
                                className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1539593395743-7da5ee10ff07?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-110 transition-transform duration-700"
                            ></div>
                            <span className="absolute top-4 left-4 bg-black/60 backdrop-blur border border-white/10 text-jstar-ruby text-xs font-mono px-2 py-1 rounded">puzzles</span>
                        </div>
                        <div className="p-6 flex flex-col flex-1">
                            <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-jstar-ruby transition-colors">
                                Solving the 4x4 Blindfolded
                            </h3>
                            <p className="text-sm text-jstar-muted mb-6 flex-1">
                                Memory techniques and parity algorithms for big cubes.
                            </p>
                            <div className="flex items-center justify-between text-xs text-jstar-muted border-t border-white/5 pt-4">
                                <span>Feb 08, 2026</span>
                                <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" /> 8 min
                                </span>
                            </div>
                        </div>
                    </article>

                    {/* Post Card 3 */}
                    <article className="glass rounded-xl overflow-hidden hover:-translate-y-2 hover:shadow-xl hover:border-jstar-film/30 transition-all duration-300 group cursor-pointer flex flex-col h-full">
                        <div className="h-48 bg-gradient-to-br from-jstar-film/20 to-black relative overflow-hidden">
                            <div
                                className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-110 transition-transform duration-700"
                            ></div>
                            <span className="absolute top-4 left-4 bg-black/60 backdrop-blur border border-white/10 text-jstar-film text-xs font-mono px-2 py-1 rounded">film</span>
                        </div>
                        <div className="p-6 flex flex-col flex-1">
                            <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-jstar-film transition-colors">
                                Color Grading in DaVinci Resolve
                            </h3>
                            <p className="text-sm text-jstar-muted mb-6 flex-1">
                                Creating the teal and orange look without destroying skin tones.
                            </p>
                            <div className="flex items-center justify-between text-xs text-jstar-muted border-t border-white/5 pt-4">
                                <span>Feb 05, 2026</span>
                                <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" /> 15 min
                                </span>
                            </div>
                        </div>
                    </article>
                </div>
            </section>
        </div>
    )
}
