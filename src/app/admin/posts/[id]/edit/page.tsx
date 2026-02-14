import { notFound } from 'next/navigation'
import { getPostById } from '@/features/posts/actions/post.actions'
import { getAllTags } from '@/features/tags/actions/tag.actions'
import { getAllCategories } from '@/features/categories/actions/category.actions'
import { PostForm } from '@/features/posts/components'

interface PageProps {
    params: Promise<{
        id: string
    }>
}

export default async function EditPostPage({ params }: PageProps) {
    const { id } = await params

    const [post, tags, categories] = await Promise.all([
        getPostById(id),
        getAllTags(),
        getAllCategories(),
    ])

    if (!post) {
        notFound()
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Edit Post</h1>
                <p className="text-muted-foreground">Edit your blog post</p>
            </div>
            <PostForm
                post={post}
                tags={tags}
                categories={categories}
            />
        </div>
    )
}
