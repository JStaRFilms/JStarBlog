import { getAllTags } from '@/features/tags/actions/tag.actions'
import { getAllCategories } from '@/features/categories/actions/category.actions'
import { PostForm } from '@/features/posts/components'

export default async function NewPostPage() {
    const [tags, categories] = await Promise.all([
        getAllTags(),
        getAllCategories(),
    ])

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Create New Post</h1>
                <p className="text-muted-foreground">Write a new blog post</p>
            </div>
            <PostForm
                tags={tags}
                categories={categories}
            />
        </div>
    )
}
