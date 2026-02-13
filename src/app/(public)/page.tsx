import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, FileText, Tag, Folder } from 'lucide-react'

export default function Home() {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="container-wide py-16 md:py-24">
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
                    <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                        Welcome to{' '}
                        <span className="gradient-text">J-Star Blog</span>
                    </h1>
                    <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
                        A Notion-style blog platform for developers and creators. 
                        Write beautiful articles with a rich block-based editor, 
                        organize with tags and categories, and share with the world.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Button asChild size="lg">
                            <Link href="/admin">
                                Start Writing
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="lg">
                            <Link href="/admin/posts">Browse Posts</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="container-wide py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FeatureCard
                        icon={FileText}
                        title="Rich Editor"
                        description="Notion-style block editor with markdown support, code blocks, and embeds."
                    />
                    <FeatureCard
                        icon={Tag}
                        title="Tags & Categories"
                        description="Organize your content with flexible tagging and category systems."
                    />
                    <FeatureCard
                        icon={Folder}
                        title="SEO Optimized"
                        description="Built-in SEO features including meta tags, sitemaps, and RSS feeds."
                    />
                </div>
            </section>

            {/* Recent Posts Placeholder */}
            <section className="container-wide py-12">
                <h2 className="text-2xl font-bold mb-6">Recent Posts</h2>
                <div className="rounded-lg border border-dashed p-12 text-center">
                    <p className="text-muted-foreground">
                        No posts yet.{' '}
                        <Link href="/admin/posts/new" className="text-primary hover:underline">
                            Create your first post
                        </Link>
                    </p>
                </div>
            </section>
        </div>
    )
}

function FeatureCard({
    icon: Icon,
    title,
    description,
}: {
    icon: React.ElementType
    title: string
    description: string
}) {
    return (
        <div className="rounded-xl border bg-card p-6 hover-lift">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                <Icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
    )
}
