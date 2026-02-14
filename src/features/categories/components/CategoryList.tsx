'use client'

import { useState } from 'react'
import { createCategory, updateCategory, deleteCategory } from '@/features/categories/actions/category.actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import type { CategoryWithPostCount } from '@/features/categories/services/category.service'

interface CategoryListProps {
    categories: CategoryWithPostCount[]
}

export function CategoryList({ categories: initialCategories }: CategoryListProps) {
    const [categories, setCategories] = useState(initialCategories)
    const [isCreateOpen, setIsCreateOpen] = useState(false)
    const [editingCategory, setEditingCategory] = useState<CategoryWithPostCount | null>(null)
    const [deletingCategory, setDeletingCategory] = useState<CategoryWithPostCount | null>(null)
    const [name, setName] = useState('')
    const [slug, setSlug] = useState('')
    const [description, setDescription] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const resetForm = () => {
        setName('')
        setSlug('')
        setDescription('')
    }

    const handleCreate = async () => {
        if (!name.trim()) {
            toast.error('Name is required')
            return
        }

        setIsSubmitting(true)
        try {
            const newCategory = await createCategory({
                name: name.trim(),
                slug: slug.trim() || undefined,
                description: description.trim() || undefined,
            })
            setCategories((prev) =>
                [...prev, { ...newCategory, _count: { posts: 0 } }].sort((a, b) => a.name.localeCompare(b.name))
            )
            setIsCreateOpen(false)
            resetForm()
            toast.success('Category created successfully')
        } catch (_error) {
            toast.error('Failed to create category')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleEdit = async () => {
        if (!editingCategory || !name.trim()) {
            toast.error('Name is required')
            return
        }

        setIsSubmitting(true)
        try {
            const updatedCategory = await updateCategory(editingCategory.id, {
                name: name.trim(),
                slug: slug.trim() || undefined,
                description: description.trim() || undefined,
            })
            setCategories((prev) =>
                prev
                    .map((c) => (c.id === editingCategory.id ? { ...c, ...updatedCategory } : c))
                    .sort((a, b) => a.name.localeCompare(b.name))
            )
            setEditingCategory(null)
            resetForm()
            toast.success('Category updated successfully')
        } catch (_error) {
            toast.error('Failed to update category')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleDelete = async () => {
        if (!deletingCategory) return

        setIsSubmitting(true)
        try {
            await deleteCategory(deletingCategory.id)
            setCategories((prev) => prev.filter((c) => c.id !== deletingCategory.id))
            setDeletingCategory(null)
            toast.success('Category deleted successfully')
        } catch (_error) {
            toast.error('Failed to delete category')
        } finally {
            setIsSubmitting(false)
        }
    }

    const openEditDialog = (category: CategoryWithPostCount) => {
        setEditingCategory(category)
        setName(category.name)
        setSlug(category.slug)
        setDescription(category.description || '')
    }

    return (
        <>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-xl font-semibold">All Categories</h2>
                    <p className="text-sm text-muted-foreground">{categories.length} categories total</p>
                </div>
                <Button onClick={() => setIsCreateOpen(true)}>New Category</Button>
            </div>

            {categories.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                    No categories yet. Create your first category to get started.
                </div>
            ) : (
                <div className="grid gap-3">
                    {categories.map((category) => (
                        <div
                            key={category.id}
                            className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                        >
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-3 mb-1">
                                    <Badge variant="secondary">{category.name}</Badge>
                                    <span className="text-sm text-muted-foreground">
                                        {category._count.posts} {category._count.posts === 1 ? 'post' : 'posts'}
                                    </span>
                                </div>
                                {category.description && (
                                    <p className="text-sm text-muted-foreground truncate">{category.description}</p>
                                )}
                            </div>
                            <div className="flex items-center gap-2 ml-4">
                                <Button variant="ghost" size="sm" onClick={() => openEditDialog(category)}>
                                    Edit
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-destructive hover:text-destructive"
                                    onClick={() => setDeletingCategory(category)}
                                >
                                    Delete
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Create Dialog */}
            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Create Category</DialogTitle>
                        <DialogDescription>Add a new category to organize your posts.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter category name"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="slug">Slug (optional)</Label>
                            <Input
                                id="slug"
                                value={slug}
                                onChange={(e) => setSlug(e.target.value)}
                                placeholder="Auto-generated from name"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description">Description (optional)</Label>
                            <Textarea
                                id="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Brief description of this category"
                                rows={3}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleCreate} disabled={isSubmitting}>
                            {isSubmitting ? 'Creating...' : 'Create'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Edit Dialog */}
            <Dialog open={!!editingCategory} onOpenChange={(open) => !open && setEditingCategory(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Category</DialogTitle>
                        <DialogDescription>Update the category details.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="edit-name">Name</Label>
                            <Input
                                id="edit-name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter category name"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="edit-slug">Slug</Label>
                            <Input
                                id="edit-slug"
                                value={slug}
                                onChange={(e) => setSlug(e.target.value)}
                                placeholder="Auto-generated from name"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="edit-description">Description</Label>
                            <Textarea
                                id="edit-description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Brief description of this category"
                                rows={3}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setEditingCategory(null)}>
                            Cancel
                        </Button>
                        <Button onClick={handleEdit} disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : 'Save'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog open={!!deletingCategory} onOpenChange={(open) => !open && setDeletingCategory(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Category</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to delete &ldquo;{deletingCategory?.name}&rdquo;?
                            {deletingCategory && deletingCategory._count.posts > 0 && (
                                <span className="block mt-2 text-destructive font-medium">
                                    This will remove this category from {deletingCategory._count.posts}{' '}
                                    {deletingCategory._count.posts === 1 ? 'post' : 'posts'}.
                                </span>
                            )}
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeletingCategory(null)}>
                            Cancel
                        </Button>
                        <Button variant="destructive" onClick={handleDelete} disabled={isSubmitting}>
                            {isSubmitting ? 'Deleting...' : 'Delete'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}
