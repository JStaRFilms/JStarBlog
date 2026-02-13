import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, Tag, Folder, Plus } from 'lucide-react'

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground mt-1">
                        Welcome to your blog admin panel
                    </p>
                </div>
                <Button asChild>
                    <Link href="/admin/posts/new">
                        <Plus className="mr-2 h-4 w-4" />
                        New Post
                    </Link>
                </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-3">
                <StatCard
                    title="Total Posts"
                    value="0"
                    description="Published posts"
                    icon={FileText}
                />
                <StatCard
                    title="Tags"
                    value="0"
                    description="Unique tags"
                    icon={Tag}
                />
                <StatCard
                    title="Categories"
                    value="0"
                    description="Content categories"
                    icon={Folder}
                />
            </div>

            {/* Quick Actions */}
            <div>
                <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Link
                        href="/admin/posts"
                        className="group flex items-center gap-4 rounded-lg border p-4 hover:bg-muted transition-colors"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <p className="font-medium group-hover:text-primary">Manage Posts</p>
                            <p className="text-sm text-muted-foreground">View all posts</p>
                        </div>
                    </Link>
                    <Link
                        href="/admin/tags"
                        className="group flex items-center gap-4 rounded-lg border p-4 hover:bg-muted transition-colors"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <Tag className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <p className="font-medium group-hover:text-primary">Manage Tags</p>
                            <p className="text-sm text-muted-foreground">Organize tags</p>
                        </div>
                    </Link>
                    <Link
                        href="/admin/categories"
                        className="group flex items-center gap-4 rounded-lg border p-4 hover:bg-muted transition-colors"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <Folder className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <p className="font-medium group-hover:text-primary">Manage Categories</p>
                            <p className="text-sm text-muted-foreground">Organize categories</p>
                        </div>
                    </Link>
                    <Link
                        href="/"
                        target="_blank"
                        className="group flex items-center gap-4 rounded-lg border p-4 hover:bg-muted transition-colors"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <p className="font-medium group-hover:text-primary">View Blog</p>
                            <p className="text-sm text-muted-foreground">Open public site</p>
                        </div>
                    </Link>
                </div>
            </div>

            {/* Recent Posts Placeholder */}
            <div>
                <h2 className="text-xl font-semibold mb-4">Recent Posts</h2>
                <Card>
                    <CardContent className="pt-6">
                        <p className="text-center text-muted-foreground">
                            No posts yet. Create your first post to get started.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

function StatCard({
    title,
    value,
    description,
    icon: Icon,
}: {
    title: string
    value: string
    description: string
    icon: React.ElementType
}) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <p className="text-xs text-muted-foreground">{description}</p>
            </CardContent>
        </Card>
    )
}
