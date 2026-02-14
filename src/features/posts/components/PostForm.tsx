'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Sparkles, Loader2 } from 'lucide-react'
import type { PostWithRelations } from '@/features/posts/services/post.service'
import { createPost, updatePost } from '@/features/posts/actions/post.actions'
import { generateExcerpt, generateSEO } from '@/features/ai'
import { Editor } from '@/features/editor'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { generateSlug } from '@/lib/utils'

interface Tag {
    id: string
    name: string
    slug: string
}

interface Category {
    id: string
    name: string
    slug: string
}

interface PostFormProps {
    post?: PostWithRelations
    tags: Tag[]
    categories: Category[]
}

type PostStatus = 'DRAFT' | 'PUBLISHED'

export function PostForm({ post, tags, categories }: PostFormProps) {
    const router = useRouter()
    const isEditing = !!post

    const [title, setTitle] = useState(post?.title ?? '')
    const [slug, setSlug] = useState(post?.slug ?? '')
    const [content, setContent] = useState(post?.content as Record<string, unknown> ?? {})
    const [excerpt, setExcerpt] = useState(post?.excerpt ?? '')
    const [coverImage, setCoverImage] = useState(post?.coverImage ?? '')
    const [seoTitle, setSeoTitle] = useState(post?.seoTitle ?? '')
    const [seoDescription, setSeoDescription] = useState(post?.seoDescription ?? '')
    const [status, setStatus] = useState<PostStatus>(post?.status ?? 'DRAFT')
    const [selectedTags, setSelectedTags] = useState<string[]>(
        post?.tags.map(({ tag }) => tag.id) ?? []
    )
    const [selectedCategories, setSelectedCategories] = useState<string[]>(
        post?.categories.map(({ category }) => category.id) ?? []
    )
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [errors, setErrors] = useState<Record<string, string>>({})
    const [isGeneratingExcerpt, setIsGeneratingExcerpt] = useState(false)
    const [isGeneratingSEO, setIsGeneratingSEO] = useState(false)
    const [aiError, setAiError] = useState<string | null>(null)

    const handleTitleChange = useCallback((newTitle: string) => {
        setTitle(newTitle)
        if (!isEditing || !post?.slug) {
            setSlug(generateSlug(newTitle))
        }
    }, [isEditing, post?.slug])

    const toggleTag = (tagId: string) => {
        setSelectedTags((prev) =>
            prev.includes(tagId) ? prev.filter((id) => id !== tagId) : [...prev, tagId]
        )
    }

    const toggleCategory = (categoryId: string) => {
        setSelectedCategories((prev) =>
            prev.includes(categoryId)
                ? prev.filter((id) => id !== categoryId)
                : [...prev, categoryId]
        )
    }

    /**
     * Generate excerpt using AI
     */
    const handleGenerateExcerpt = async () => {
        if (!title || !content || Object.keys(content).length === 0) {
            setAiError('Please add a title and content before generating excerpt')
            return
        }

        setIsGeneratingExcerpt(true)
        setAiError(null)

        try {
            const result = await generateExcerpt(title, content)
            if (result.success && result.excerpt) {
                setExcerpt(result.excerpt)
            } else {
                setAiError(result.error || 'Failed to generate excerpt')
            }
        } catch (error) {
            setAiError(error instanceof Error ? error.message : 'Failed to generate excerpt')
        } finally {
            setIsGeneratingExcerpt(false)
        }
    }

    /**
     * Generate SEO metadata using AI
     */
    const handleGenerateSEO = async () => {
        if (!title || !content || Object.keys(content).length === 0) {
            setAiError('Please add a title and content before generating SEO')
            return
        }

        setIsGeneratingSEO(true)
        setAiError(null)

        try {
            const result = await generateSEO(title, content)
            if (result.success && result.seoTitle && result.seoDescription) {
                setSeoTitle(result.seoTitle)
                setSeoDescription(result.seoDescription)
            } else {
                setAiError(result.error || 'Failed to generate SEO')
            }
        } catch (error) {
            setAiError(error instanceof Error ? error.message : 'Failed to generate SEO')
        } finally {
            setIsGeneratingSEO(false)
        }
    }

    const handleSubmit = async (publishImmediately: boolean) => {
        setIsSubmitting(true)
        setErrors({})

        try {
            const formData = {
                title,
                slug,
                content,
                excerpt: excerpt || undefined,
                coverImage: coverImage || undefined,
                seoTitle: seoTitle || undefined,
                seoDescription: seoDescription || undefined,
                status: publishImmediately ? 'PUBLISHED' : status,
                tagIds: selectedTags,
                categoryIds: selectedCategories,
            }

            if (isEditing) {
                await updatePost(post.id, formData)
            } else {
                await createPost(formData)
            }

            router.push('/admin/posts')
            router.refresh()
        } catch (error) {
            if (error instanceof Error) {
                setErrors({ _form: error.message })
            }
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
                {/* Title */}
                <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                        id="title"
                        value={title}
                        onChange={(e) => handleTitleChange(e.target.value)}
                        placeholder="Enter post title"
                        className="text-lg font-semibold"
                    />
                </div>

                {/* Slug */}
                <div className="space-y-2">
                    <Label htmlFor="slug">Slug</Label>
                    <Input
                        id="slug"
                        value={slug}
                        onChange={(e) => setSlug(e.target.value)}
                        placeholder="post-url-slug"
                    />
                    <p className="text-xs text-muted-foreground">
                        URL: /blog/{slug || 'your-slug'}
                    </p>
                </div>

                {/* Editor */}
                <div className="space-y-2">
                    <Label>Content</Label>
                    <Editor
                        content={content}
                        onJSONChange={setContent}
                        placeholder="Start writing or press '/' for commands..."
                        className="min-h-[400px]"
                    />
                </div>

                {/* Excerpt */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="excerpt">Excerpt</Label>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={handleGenerateExcerpt}
                            disabled={isGeneratingExcerpt || !title}
                            className="h-7 text-xs gap-1"
                        >
                            {isGeneratingExcerpt ? (
                                <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                                <Sparkles className="w-3 h-3" />
                            )}
                            AI Generate
                        </Button>
                    </div>
                    <Textarea
                        id="excerpt"
                        value={excerpt}
                        onChange={(e) => setExcerpt(e.target.value)}
                        placeholder="Brief description for previews..."
                        rows={3}
                    />
                </div>

                {/* Error Message */}
                {errors._form && (
                    <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {errors._form}
                    </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4">
                    <Button
                        onClick={() => handleSubmit(false)}
                        disabled={isSubmitting}
                        variant="outline"
                    >
                        Save Draft
                    </Button>
                    <Button
                        onClick={() => handleSubmit(true)}
                        disabled={isSubmitting}
                    >
                        {isEditing ? 'Update' : 'Publish'}
                    </Button>
                    {isEditing && (
                        <Button
                            variant="ghost"
                            onClick={() => router.push(`/blog/${post.slug}`)}
                            disabled={post.status !== 'PUBLISHED'}
                        >
                            View Post
                        </Button>
                    )}
                </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
                {/* Status */}
                <div className="rounded-lg border p-4 space-y-3">
                    <h3 className="font-semibold">Status</h3>
                    <Select
                        value={status}
                        onValueChange={(value) => setStatus(value as PostStatus)}
                    >
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="DRAFT">Draft</SelectItem>
                            <SelectItem value="PUBLISHED">Published</SelectItem>
                        </SelectContent>
                    </Select>
                    {post && (
                        <p className="text-xs text-muted-foreground">
                            Created: {new Date(post.createdAt).toLocaleDateString()}
                        </p>
                    )}
                </div>

                {/* Tags */}
                <div className="rounded-lg border p-4 space-y-3">
                    <h3 className="font-semibold">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <Badge
                                key={tag.id}
                                variant={selectedTags.includes(tag.id) ? 'default' : 'outline'}
                                className="cursor-pointer"
                                onClick={() => toggleTag(tag.id)}
                            >
                                {tag.name}
                            </Badge>
                        ))}
                        {tags.length === 0 && (
                            <p className="text-sm text-muted-foreground">No tags available</p>
                        )}
                    </div>
                </div>

                {/* Categories */}
                <div className="rounded-lg border p-4 space-y-3">
                    <h3 className="font-semibold">Categories</h3>
                    <div className="flex flex-wrap gap-2">
                        {categories.map((category) => (
                            <Badge
                                key={category.id}
                                variant={selectedCategories.includes(category.id) ? 'default' : 'outline'}
                                className="cursor-pointer"
                                onClick={() => toggleCategory(category.id)}
                            >
                                {category.name}
                            </Badge>
                        ))}
                        {categories.length === 0 && (
                            <p className="text-sm text-muted-foreground">No categories available</p>
                        )}
                    </div>
                </div>

                {/* Cover Image */}
                <div className="rounded-lg border p-4 space-y-3">
                    <h3 className="font-semibold">Cover Image</h3>
                    <Input
                        value={coverImage}
                        onChange={(e) => setCoverImage(e.target.value)}
                        placeholder="https://..."
                    />
                    {coverImage && (
                        <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                            <img
                                src={coverImage}
                                alt="Cover"
                                className="object-cover w-full h-full"
                            />
                        </div>
                    )}
                </div>

                {/* SEO */}
                <div className="rounded-lg border p-4 space-y-3">
                    <div className="flex items-center justify-between">
                        <h3 className="font-semibold">SEO</h3>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={handleGenerateSEO}
                            disabled={isGeneratingSEO || !title}
                            className="h-7 text-xs gap-1"
                        >
                            {isGeneratingSEO ? (
                                <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                                <Sparkles className="w-3 h-3" />
                            )}
                            AI Generate
                        </Button>
                    </div>
                    {aiError && (
                        <p className="text-xs text-destructive">{aiError}</p>
                    )}
                    <div className="space-y-2">
                        <Label htmlFor="seoTitle">SEO Title</Label>
                        <Input
                            id="seoTitle"
                            value={seoTitle}
                            onChange={(e) => setSeoTitle(e.target.value)}
                            placeholder={title || 'SEO Title'}
                        />
                        <p className="text-xs text-muted-foreground">
                            {(seoTitle || title).length}/60 characters
                        </p>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="seoDescription">SEO Description</Label>
                        <Textarea
                            id="seoDescription"
                            value={seoDescription}
                            onChange={(e) => setSeoDescription(e.target.value)}
                            placeholder={excerpt || 'SEO Description'}
                            rows={3}
                        />
                        <p className="text-xs text-muted-foreground">
                            {(seoDescription || excerpt).length}/160 characters
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
