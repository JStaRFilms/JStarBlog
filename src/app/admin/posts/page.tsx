import Link from 'next/link'
import { getAllPosts } from '@/features/posts/actions/post.actions'
import { PostList } from '@/features/posts/components'
import { Button } from '@/components/ui/button'

interface PageProps {
    searchParams: Promise<{
        status?: string
        page?: string
        sortBy?: string
        sortOrder?: string
    }>
}

export default async function AdminPostsPage({ searchParams }: PageProps) {
    const params = await searchParams

    const postsResult = await getAllPosts({
        status: params.status as 'DRAFT' | 'PUBLISHED' | undefined,
        page: params.page ? parseInt(params.page) : 1,
        sortBy: params.sortBy as 'createdAt' | 'publishedAt' | 'title' | undefined,
        sortOrder: params.sortOrder as 'asc' | 'desc' | undefined,
    })

    const { posts, total, page, totalPages } = postsResult
    const totalPublished = posts.filter((p) => p.status === 'PUBLISHED').length
    const totalDrafts = posts.filter((p) => p.status === 'DRAFT').length

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Posts</h1>
                    <p className="text-muted-foreground">Manage your blog posts</p>
                </div>
                <Button asChild>
                    <Link href="/admin/posts/new">New Post</Link>
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
                <div className="rounded-lg border bg-card p-4">
                    <p className="text-sm text-muted-foreground">Total Posts</p>
                    <p className="text-2xl font-bold">{total}</p>
                </div>
                <div className="rounded-lg border bg-card p-4">
                    <p className="text-sm text-muted-foreground">Published</p>
                    <p className="text-2xl font-bold text-green-600">{totalPublished}</p>
                </div>
                <div className="rounded-lg border bg-card p-4">
                    <p className="text-sm text-muted-foreground">Drafts</p>
                    <p className="text-2xl font-bold text-yellow-600">{totalDrafts}</p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-4">
                <div className="flex gap-2">
                    <Button
                        variant={!params.status ? 'default' : 'outline'}
                        size="sm"
                        asChild
                    >
                        <Link href="/admin/posts">All</Link>
                    </Button>
                    <Button
                        variant={params.status === 'PUBLISHED' ? 'default' : 'outline'}
                        size="sm"
                        asChild
                    >
                        <Link href="/admin/posts?status=PUBLISHED">Published</Link>
                    </Button>
                    <Button
                        variant={params.status === 'DRAFT' ? 'default' : 'outline'}
                        size="sm"
                        asChild
                    >
                        <Link href="/admin/posts?status=DRAFT">Drafts</Link>
                    </Button>
                </div>
            </div>

            {/* Post List */}
            <PostList posts={posts} />

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2">
                    {page > 1 && (
                        <Button variant="outline" size="sm" asChild>
                            <Link
                                href={`/admin/posts?page=${page - 1}${params.status ? `&status=${params.status}` : ''
                                    }`}
                            >
                                Previous
                            </Link>
                        </Button>
                    )}
                    <span className="text-sm text-muted-foreground">
                        Page {page} of {totalPages}
                    </span>
                    {page < totalPages && (
                        <Button variant="outline" size="sm" asChild>
                            <Link
                                href={`/admin/posts?page=${page + 1}${params.status ? `&status=${params.status}` : ''
                                    }`}
                            >
                                Next
                            </Link>
                        </Button>
                    )}
                </div>
            )}
        </div>
    )
}
