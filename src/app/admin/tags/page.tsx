import { getAllTags } from '@/features/tags/actions/tag.actions'
import { TagList } from '@/features/tags/components'

export default async function AdminTagsPage() {
    const tags = await getAllTags()

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold">Tags</h1>
                <p className="text-muted-foreground">Manage tags for organizing your posts</p>
            </div>

            {/* Tag List with CRUD */}
            <TagList tags={tags} />
        </div>
    )
}
