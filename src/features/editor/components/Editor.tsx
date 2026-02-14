'use client'

import { useEffect, useRef } from 'react'
import { EditorContent } from '@tiptap/react'
import type { EditorProps } from '../types'
import { useEditor } from '../hooks/useEditor'
import { EditorToolbar } from './EditorToolbar'
import { EditorBubbleMenu } from './EditorBubbleMenu'
import { cn } from '@/lib/utils'

/**
 * Main TipTap editor component with toolbar and bubble menu.
 * Provides a Notion-style editing experience with slash commands.
 */
export function Editor({
    content,
    onChange,
    onJSONChange,
    placeholder = "Start writing or press '/' for commands...",
    className,
    editorClassName,
    editable = true,
    autofocus = false,
    onStatsChange,
}: EditorProps) {
    const containerRef = useRef<HTMLDivElement>(null)

    const { editor, getStats } = useEditor({
        content,
        placeholder,
        editable,
        autofocus,
        onUpdate: ({ editor }) => {
            if (onChange) {
                onChange(editor.getHTML())
            }
            if (onJSONChange) {
                onJSONChange(editor.getJSON())
            }
            if (onStatsChange) {
                onStatsChange(getStats())
            }
        },
    })

    // Update editor content when content prop changes
    useEffect(() => {
        if (editor && content && editor.isEmpty) {
            editor.commands.setContent(content)
        }
    }, [editor, content])

    // Update editable state when prop changes
    useEffect(() => {
        if (editor) {
            editor.setEditable(editable)
        }
    }, [editor, editable])

    return (
        <div ref={containerRef} className={cn('rounded-lg border', className)}>
            {editable && <EditorToolbar editor={editor} />}
            <div
                className={cn(
                    'prose prose-sm dark:prose-invert max-w-none p-4',
                    '[&_p.is-editor-empty:first-child]:before:text-muted-foreground [&_p.is-editor-empty:first-child]:before:content-[attr(data-placeholder)]',
                    editorClassName
                )}
            >
                <EditorContent editor={editor} />
            </div>
            {editable && <EditorBubbleMenu editor={editor} />}
        </div>
    )
}
