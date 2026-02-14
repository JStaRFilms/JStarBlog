'use client'

import { useState } from 'react'
import { createTag, updateTag, deleteTag } from '@/features/tags/actions/tag.actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
import type { TagWithPostCount } from '@/features/tags/services/tag.service'

interface TagListProps {
    tags: TagWithPostCount[]
}

export function TagList({ tags: initialTags }: TagListProps) {
    const [tags, setTags] = useState(initialTags)
    const [isCreateOpen, setIsCreateOpen] = useState(false)
    const [editingTag, setEditingTag] = useState<TagWithPostCount | null>(null)
    const [deletingTag, setDeletingTag] = useState<TagWithPostCount | null>(null)
    const [name, setName] = useState('')
    const [slug, setSlug] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const resetForm = () => {
        setName('')
        setSlug('')
    }

    const handleCreate = async () => {
        if (!name.trim()) {
            toast.error('Name is required')
            return
        }

        setIsSubmitting(true)
        try {
            const newTag = await createTag({ name: name.trim(), slug: slug.trim() || undefined })
            setTags((prev) => [...prev, { ...newTag, _count: { posts: 0 } }].sort((a, b) => a.name.localeCompare(b.name)))
            setIsCreateOpen(false)
            resetForm()
            toast.success('Tag created successfully')
        } catch (_error) {
            toast.error('Failed to create tag')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleEdit = async () => {
        if (!editingTag || !name.trim()) {
            toast.error('Name is required')
            return
        }

        setIsSubmitting(true)
        try {
            const updatedTag = await updateTag(editingTag.id, { name: name.trim(), slug: slug.trim() || undefined })
            setTags((prev) =>
                prev
                    .map((t) => (t.id === editingTag.id ? { ...t, ...updatedTag } : t))
                    .sort((a, b) => a.name.localeCompare(b.name))
            )
            setEditingTag(null)
            resetForm()
            toast.success('Tag updated successfully')
        } catch (_error) {
            toast.error('Failed to update tag')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleDelete = async () => {
        if (!deletingTag) return

        setIsSubmitting(true)
        try {
            await deleteTag(deletingTag.id)
            setTags((prev) => prev.filter((t) => t.id !== deletingTag.id))
            setDeletingTag(null)
            toast.success('Tag deleted successfully')
        } catch (_error) {
            toast.error('Failed to delete tag')
        } finally {
            setIsSubmitting(false)
        }
    }

    const openEditDialog = (tag: TagWithPostCount) => {
        setEditingTag(tag)
        setName(tag.name)
        setSlug(tag.slug)
    }

    return (
        <>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-xl font-semibold">All Tags</h2>
                    <p className="text-sm text-muted-foreground">{tags.length} tags total</p>
                </div>
                <Button onClick={() => setIsCreateOpen(true)}>New Tag</Button>
            </div>

            {tags.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                    No tags yet. Create your first tag to get started.
                </div>
            ) : (
                <div className="grid gap-3">
                    {tags.map((tag) => (
                        <div
                            key={tag.id}
                            className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <Badge variant="secondary">{tag.name}</Badge>
                                <span className="text-sm text-muted-foreground">
                                    {tag._count.posts} {tag._count.posts === 1 ? 'post' : 'posts'}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="ghost" size="sm" onClick={() => openEditDialog(tag)}>
                                    Edit
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-destructive hover:text-destructive"
                                    onClick={() => setDeletingTag(tag)}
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
                        <DialogTitle>Create Tag</DialogTitle>
                        <DialogDescription>Add a new tag to organize your posts.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter tag name"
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
            <Dialog open={!!editingTag} onOpenChange={(open) => !open && setEditingTag(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Tag</DialogTitle>
                        <DialogDescription>Update the tag name and slug.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="edit-name">Name</Label>
                            <Input
                                id="edit-name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter tag name"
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
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setEditingTag(null)}>
                            Cancel
                        </Button>
                        <Button onClick={handleEdit} disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : 'Save'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog open={!!deletingTag} onOpenChange={(open) => !open && setDeletingTag(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Tag</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to delete &ldquo;{deletingTag?.name}&rdquo;?
                            {deletingTag && deletingTag._count.posts > 0 && (
                                <span className="block mt-2 text-destructive font-medium">
                                    This will remove this tag from {deletingTag._count.posts}{' '}
                                    {deletingTag._count.posts === 1 ? 'post' : 'posts'}.
                                </span>
                            )}
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeletingTag(null)}>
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
