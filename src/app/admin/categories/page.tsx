import { getAllCategories } from '@/features/categories/actions/category.actions'
import { CategoryList } from '@/features/categories/components'

export default async function AdminCategoriesPage() {
    const categories = await getAllCategories()

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold">Categories</h1>
                <p className="text-muted-foreground">Manage categories for organizing your posts</p>
            </div>

            {/* Category List with CRUD */}
            <CategoryList categories={categories} />
        </div>
    )
}
