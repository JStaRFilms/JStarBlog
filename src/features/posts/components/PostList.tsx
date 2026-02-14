import type { PostWithRelations } from '@/features/posts/services/post.service'
import { PostCard } from './PostCard'

interface PostListProps {
    posts: PostWithRelations[]
    onDelete?: (id: string) => void
    onStatusChange?: (id: string) => void
}

export function PostList({ posts, onDelete, onStatusChange }: PostListProps) {
    if (posts.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="rounded-full bg-muted p-4">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8 text-muted-foreground"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                    </svg>
                </div>
                <h3 className="mt-4 font-semibold">No posts yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                    Create your first post to get started.
                </p>
            </div>
        )
    }

    return (
        <div className="space-y-3">
            {posts.map((post) => (
                <PostCard
                    key={post.id}
                    post={post}
                    onDelete={onDelete}
                    onStatusChange={onStatusChange}
                />
            ))}
        </div>
    )
}
