'use client'

import type { Editor } from '@tiptap/react'
import { useCallback, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
    Bold,
    Italic,
    Underline,
    Strikethrough,
    Code,
    Heading1,
    Heading2,
    Heading3,
    List,
    ListOrdered,
    Quote,
    Undo,
    Redo,
    AlignLeft,
    AlignCenter,
    AlignRight,
    Link,
    Unlink,
    Code2,
    Minus,
    FileDown,
    FileUp,
} from 'lucide-react'
import { markdownToJSON, jsonToMarkdown, readMarkdownFile, downloadMarkdown } from '../utils/markdown'
import type { EditorContent } from '../types'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

interface EditorToolbarProps {
    editor: Editor | null
    className?: string
}

/**
 * Toolbar component for the TipTap editor.
 * Provides formatting buttons for text styling, headings, lists, and more.
 */
export function EditorToolbar({ editor, className }: EditorToolbarProps) {
    const fileInputRef = useRef<HTMLInputElement>(null)

    const setLink = useCallback(() => {
        if (!editor) return

        const previousUrl = editor.getAttributes('link').href
        const url = window.prompt('Enter URL:', previousUrl)

        if (url === null) return
        if (url === '') {
            editor.chain().focus().extendMarkRange('link').unsetLink().run()
            return
        }

        editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
    }, [editor])

    /**
     * Handle markdown file import
     */
    const handleImportMarkdown = useCallback(async () => {
        const input = fileInputRef.current
        if (!input) return

        input.click()
    }, [])

    /**
     * Process the selected markdown file
     */
    const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file || !editor) return

        try {
            const markdown = await readMarkdownFile(file)
            const json = markdownToJSON(markdown)

            if (json) {
                editor.commands.setContent(json as EditorContent)
            }
        } catch (error) {
            console.error('Failed to import markdown:', error)
        }

        // Reset the input so the same file can be selected again
        e.target.value = ''
    }, [editor])

    /**
     * Handle markdown export
     */
    const handleExportMarkdown = useCallback(() => {
        if (!editor) return

        const json = editor.getJSON() as EditorContent
        const markdown = jsonToMarkdown(json)

        downloadMarkdown(markdown, 'post.md')
    }, [editor])

    if (!editor) {
        return null
    }

    const isActive = (name: string, attributes?: Record<string, unknown>) => {
        return editor.isActive(name, attributes)
    }

    const ToolbarButton = ({
        onClick,
        isActive: active,
        disabled = false,
        children,
        title,
    }: {
        onClick: () => void
        isActive?: boolean
        disabled?: boolean
        children: React.ReactNode
        title: string
    }) => (
        <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClick}
            disabled={disabled}
            title={title}
            className={cn(
                'h-8 w-8 p-0',
                active && 'bg-accent text-accent-foreground'
            )}
        >
            {children}
        </Button>
    )

    return (
        <div className={cn('flex flex-wrap items-center gap-1 border-b p-2', className)}>
            {/* History */}
            <ToolbarButton
                onClick={() => editor.chain().focus().undo().run()}
                disabled={!editor.can().undo()}
                title="Undo"
            >
                <Undo className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().redo().run()}
                disabled={!editor.can().redo()}
                title="Redo"
            >
                <Redo className="h-4 w-4" />
            </ToolbarButton>

            <Separator orientation="vertical" className="mx-1 h-6" />

            {/* Headings Dropdown */}
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 gap-1">
                        <Heading1 className="h-4 w-4" />
                        <span className="sr-only">Headings</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                    <DropdownMenuItem
                        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                        className={cn(isActive('heading', { level: 1 }) && 'bg-accent')}
                    >
                        <Heading1 className="mr-2 h-4 w-4" />
                        Heading 1
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                        className={cn(isActive('heading', { level: 2 }) && 'bg-accent')}
                    >
                        <Heading2 className="mr-2 h-4 w-4" />
                        Heading 2
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                        className={cn(isActive('heading', { level: 3 }) && 'bg-accent')}
                    >
                        <Heading3 className="mr-2 h-4 w-4" />
                        Heading 3
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <Separator orientation="vertical" className="mx-1 h-6" />

            {/* Text Formatting */}
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleBold().run()}
                isActive={isActive('bold')}
                title="Bold"
            >
                <Bold className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleItalic().run()}
                isActive={isActive('italic')}
                title="Italic"
            >
                <Italic className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleUnderline().run()}
                isActive={isActive('underline')}
                title="Underline"
            >
                <Underline className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleStrike().run()}
                isActive={isActive('strike')}
                title="Strikethrough"
            >
                <Strikethrough className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleCode().run()}
                isActive={isActive('code')}
                title="Inline Code"
            >
                <Code className="h-4 w-4" />
            </ToolbarButton>

            <Separator orientation="vertical" className="mx-1 h-6" />

            {/* Text Alignment */}
            <ToolbarButton
                onClick={() => editor.chain().focus().setTextAlign('left').run()}
                isActive={editor.isActive({ textAlign: 'left' })}
                title="Align Left"
            >
                <AlignLeft className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().setTextAlign('center').run()}
                isActive={editor.isActive({ textAlign: 'center' })}
                title="Align Center"
            >
                <AlignCenter className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().setTextAlign('right').run()}
                isActive={editor.isActive({ textAlign: 'right' })}
                title="Align Right"
            >
                <AlignRight className="h-4 w-4" />
            </ToolbarButton>

            <Separator orientation="vertical" className="mx-1 h-6" />

            {/* Lists */}
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                isActive={isActive('bulletList')}
                title="Bullet List"
            >
                <List className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                isActive={isActive('orderedList')}
                title="Ordered List"
            >
                <ListOrdered className="h-4 w-4" />
            </ToolbarButton>

            <Separator orientation="vertical" className="mx-1 h-6" />

            {/* Blocks */}
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                isActive={isActive('blockquote')}
                title="Quote"
            >
                <Quote className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                isActive={isActive('codeBlock')}
                title="Code Block"
            >
                <Code2 className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().setHorizontalRule().run()}
                title="Horizontal Rule"
            >
                <Minus className="h-4 w-4" />
            </ToolbarButton>

            <Separator orientation="vertical" className="mx-1 h-6" />

            {/* Link */}
            <ToolbarButton
                onClick={setLink}
                isActive={isActive('link')}
                title="Add Link"
            >
                <Link className="h-4 w-4" />
            </ToolbarButton>
            {isActive('link') && (
                <ToolbarButton
                    onClick={() => editor.chain().focus().unsetLink().run()}
                    title="Remove Link"
                >
                    <Unlink className="h-4 w-4" />
                </ToolbarButton>
            )}

            <Separator orientation="vertical" className="mx-1 h-6" />

            {/* Markdown Import/Export */}
            <ToolbarButton
                onClick={handleImportMarkdown}
                title="Import Markdown"
            >
                <FileUp className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={handleExportMarkdown}
                title="Export Markdown"
            >
                <FileDown className="h-4 w-4" />
            </ToolbarButton>

            {/* Hidden file input for markdown import */}
            <input
                ref={fileInputRef}
                type="file"
                accept=".md,.markdown,.txt"
                onChange={handleFileChange}
                className="hidden"
            />
        </div>
    )
}
