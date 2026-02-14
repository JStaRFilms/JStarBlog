'use client'

import type { Editor } from '@tiptap/react'
import { BubbleMenu } from '@tiptap/react/menus'
import { Button } from '@/components/ui/button'
import {
    Bold,
    Italic,
    Underline,
    Strikethrough,
    Code,
    Link,
    Unlink,
} from 'lucide-react'
import { useCallback } from 'react'
import { cn } from '@/lib/utils'

interface EditorBubbleMenuProps {
    editor: Editor | null
    className?: string
}

/**
 * Bubble menu that appears on text selection.
 * Provides quick formatting options for inline styling.
 */
export function EditorBubbleMenu({ editor, className }: EditorBubbleMenuProps) {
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

    if (!editor) {
        return null
    }

    const isActive = (name: string) => editor.isActive(name)

    const MenuButton = ({
        onClick,
        isActive: active,
        children,
        title,
    }: {
        onClick: () => void
        isActive?: boolean
        children: React.ReactNode
        title: string
    }) => (
        <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClick}
            title={title}
            className={cn(
                'h-7 w-7 p-0',
                active && 'bg-accent text-accent-foreground'
            )}
        >
            {children}
        </Button>
    )

    return (
        <BubbleMenu
            editor={editor}
            className={cn(
                'flex items-center gap-0.5 rounded-lg border bg-background p-1 shadow-md',
                className
            )}
        >
            <MenuButton
                onClick={() => editor.chain().focus().toggleBold().run()}
                isActive={isActive('bold')}
                title="Bold"
            >
                <Bold className="h-3.5 w-3.5" />
            </MenuButton>
            <MenuButton
                onClick={() => editor.chain().focus().toggleItalic().run()}
                isActive={isActive('italic')}
                title="Italic"
            >
                <Italic className="h-3.5 w-3.5" />
            </MenuButton>
            <MenuButton
                onClick={() => editor.chain().focus().toggleUnderline().run()}
                isActive={isActive('underline')}
                title="Underline"
            >
                <Underline className="h-3.5 w-3.5" />
            </MenuButton>
            <MenuButton
                onClick={() => editor.chain().focus().toggleStrike().run()}
                isActive={isActive('strike')}
                title="Strikethrough"
            >
                <Strikethrough className="h-3.5 w-3.5" />
            </MenuButton>
            <MenuButton
                onClick={() => editor.chain().focus().toggleCode().run()}
                isActive={isActive('code')}
                title="Inline Code"
            >
                <Code className="h-3.5 w-3.5" />
            </MenuButton>
            <MenuButton
                onClick={setLink}
                isActive={isActive('link')}
                title="Add Link"
            >
                <Link className="h-3.5 w-3.5" />
            </MenuButton>
            {isActive('link') && (
                <MenuButton
                    onClick={() => editor.chain().focus().unsetLink().run()}
                    title="Remove Link"
                >
                    <Unlink className="h-3.5 w-3.5" />
                </MenuButton>
            )}
        </BubbleMenu>
    )
}
