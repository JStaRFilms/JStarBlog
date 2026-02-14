'use client'

import { useEditor as useTiptapEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import Youtube from '@tiptap/extension-youtube'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import { Table } from '@tiptap/extension-table'
import { TableRow } from '@tiptap/extension-table-row'
import { TableCell } from '@tiptap/extension-table-cell'
import { TableHeader } from '@tiptap/extension-table-header'
import HorizontalRule from '@tiptap/extension-horizontal-rule'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import Typography from '@tiptap/extension-typography'
import CharacterCount from '@tiptap/extension-character-count'
import { common, createLowlight } from 'lowlight'
import { useCallback, useMemo } from 'react'
import type { UseEditorOptions, UseEditorReturn, EditorContent, EditorStats } from '../types'

const lowlight = createLowlight(common)

/**
 * Custom hook for initializing and managing a TipTap editor
 * with all required extensions for a Notion-like editing experience
 */
export function useEditor(options: UseEditorOptions = {}): UseEditorReturn {
    const {
        content,
        placeholder = "Type '/' for commands...",
        editable = true,
        autofocus = false,
        onUpdate,
        characterLimit = 50000,
    } = options

    const extensions = useMemo(
        () => [
            StarterKit.configure({
                heading: {
                    levels: [1, 2, 3],
                },
                codeBlock: false,
            }),
            Placeholder.configure({
                placeholder,
            }),
            CodeBlockLowlight.configure({
                lowlight,
                defaultLanguage: 'plaintext',
            }),
            Image.configure({
                inline: false,
                allowBase64: true,
                HTMLAttributes: {
                    class: 'rounded-lg max-w-full h-auto',
                },
            }),
            Link.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: 'text-primary underline cursor-pointer',
                },
            }),
            Youtube.configure({
                controls: true,
                nocookie: true,
                HTMLAttributes: {
                    class: 'rounded-lg',
                },
            }),
            TaskList.configure({
                HTMLAttributes: {
                    class: 'not-pro pl-2',
                },
            }),
            TaskItem.configure({
                HTMLAttributes: {
                    class: 'flex items-start gap-2',
                },
            }),
            Table.configure({
                resizable: true,
                HTMLAttributes: {
                    class: 'border-collapse table-auto w-full',
                },
            }),
            TableRow,
            TableCell.configure({
                HTMLAttributes: {
                    class: 'border border-border p-2',
                },
            }),
            TableHeader.configure({
                HTMLAttributes: {
                    class: 'border border-border p-2 bg-muted font-semibold',
                },
            }),
            HorizontalRule,
            Underline,
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Typography,
            CharacterCount.configure({
                limit: characterLimit,
            }),
        ],
        [placeholder, characterLimit]
    )

    const editor = useTiptapEditor({
        extensions,
        content: content ?? undefined,
        editable,
        autofocus,
        onUpdate: ({ editor }) => {
            if (onUpdate) {
                onUpdate({ editor })
            }
        },
        editorProps: {
            attributes: {
                class:
                    'prose prose-lg dark:prose-invert max-w-none focus:outline-none min-h-[200px]',
            },
        },
    })

    const getJSON = useCallback((): EditorContent => {
        if (!editor) {
            return { type: 'doc', content: [] }
        }
        return editor.getJSON() as EditorContent
    }, [editor])

    const getHTML = useCallback((): string => {
        if (!editor) {
            return ''
        }
        return editor.getHTML()
    }, [editor])

    const getStats = useCallback((): EditorStats => {
        if (!editor) {
            return { characters: 0, words: 0 }
        }
        const storage = editor.storage.characterCount
        return {
            characters: storage.characters?.() ?? 0,
            words: storage.words?.() ?? 0,
        }
    }, [editor])

    const setContent = useCallback(
        (newContent: EditorContent) => {
            if (editor) {
                editor.commands.setContent(newContent)
            }
        },
        [editor]
    )

    const clearContent = useCallback(() => {
        if (editor) {
            editor.commands.clearContent()
        }
    }, [editor])

    const focus = useCallback(() => {
        if (editor) {
            editor.commands.focus()
        }
    }, [editor])

    return {
        editor,
        getJSON,
        getHTML,
        getStats,
        setContent,
        clearContent,
        focus,
    }
}
