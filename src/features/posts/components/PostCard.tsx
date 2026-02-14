'use client'

import Link from 'next/link'
import { format } from 'date-fns'
import type { PostWithRelations } from '@/features/posts/services/post.service'
import { deletePost, publishPost, unpublishPost } from '@/features/posts/actions/post.actions'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface PostCardProps {
    post: PostWithRelations
    onDelete?: (id: string) => void
    onStatusChange?: (id: string) => void
}

export function PostCard({ post, onDelete, onStatusChange }: PostCardProps) {
    const handleDelete = async () => {
        if (confirm('Are you sure you want to delete this post?')) {
            await deletePost(post.id)
            onDelete?.(post.id)
        }
    }

    const handleTogglePublish = async () => {
        if (post.status === 'DRAFT') {
            await publishPost(post.id)
        } else {
            await unpublishPost(post.id)
        }
        onStatusChange?.(post.id)
    }

    const statusBadgeVariant = post.status === 'PUBLISHED' ? 'default' : 'secondary'

    return (
        <div className="group flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50">
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                    <h3 className="truncate font-semibold">{post.title}</h3>
                    <Badge variant={statusBadgeVariant} className="shrink-0">
                        {post.status}
                    </Badge>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span>{format(new Date(post.createdAt), 'MMM d, yyyy')}</span>
                    {post.tags.length > 0 && (
                        <div className="flex gap-1">
                            {post.tags.slice(0, 3).map(({ tag }) => (
                                <Badge key={tag.id} variant="outline" className="text-xs">
                                    {tag.name}
                                </Badge>
                            ))}
                            {post.tags.length > 3 && (
                                <span className="text-xs">+{post.tags.length - 3}</span>
                            )}
                        </div>
                    )}
                    <span className="text-xs">{post.readingTime} min read</span>
                    <span className="text-xs">{post.viewCount} views</span>
                </div>
            </div>
            <div className="ml-4 flex items-center gap-2">
                {post.status === 'PUBLISHED' && (
                    <Button variant="ghost" size="sm" asChild>
                        <Link href={`/blog/${post.slug}`} target="_blank">
                            View
                        </Link>
                    </Button>
                )}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <span className="sr-only">Open menu</span>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                                />
                            </svg>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                            <Link href={`/admin/posts/${post.id}/edit`}>Edit</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleTogglePublish}>
                            {post.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            onClick={handleDelete}
                            className="text-destructive focus:text-destructive"
                        >
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
    )
}
