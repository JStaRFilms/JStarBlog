'use client'

import { Extension } from '@tiptap/core'
import { PluginKey } from '@tiptap/pm/state'
import { Suggestion, type SuggestionOptions } from '@tiptap/suggestion'
import type { EditorInstance, SlashCommandItem } from '../types'

export const SlashCommandPluginKey = new PluginKey('slashCommand')

/**
 * Default slash command items for the editor
 */
export const defaultSlashCommands: SlashCommandItem[] = [
    {
        id: 'heading1',
        title: 'Heading 1',
        description: 'Big section heading',
        icon: 'Heading1',
        keywords: ['h1', 'title', 'heading'],
        action: (editor: EditorInstance) => {
            editor.chain().focus().toggleHeading({ level: 1 }).run()
        },
    },
    {
        id: 'heading2',
        title: 'Heading 2',
        description: 'Medium section heading',
        icon: 'Heading2',
        keywords: ['h2', 'heading'],
        action: (editor: EditorInstance) => {
            editor.chain().focus().toggleHeading({ level: 2 }).run()
        },
    },
    {
        id: 'heading3',
        title: 'Heading 3',
        description: 'Small section heading',
        icon: 'Heading3',
        keywords: ['h3', 'heading'],
        action: (editor: EditorInstance) => {
            editor.chain().focus().toggleHeading({ level: 3 }).run()
        },
    },
    {
        id: 'paragraph',
        title: 'Paragraph',
        description: 'Just start writing with plain text',
        icon: 'Text',
        keywords: ['p', 'text', 'paragraph'],
        action: (editor: EditorInstance) => {
            editor.chain().focus().setParagraph().run()
        },
    },
    {
        id: 'bulletList',
        title: 'Bullet List',
        description: 'Create a simple bullet list',
        icon: 'List',
        keywords: ['ul', 'list', 'bullet', 'unordered'],
        action: (editor: EditorInstance) => {
            editor.chain().focus().toggleBulletList().run()
        },
    },
    {
        id: 'numberedList',
        title: 'Numbered List',
        description: 'Create a numbered list',
        icon: 'ListOrdered',
        keywords: ['ol', 'list', 'numbered', 'ordered'],
        action: (editor: EditorInstance) => {
            editor.chain().focus().toggleOrderedList().run()
        },
    },
    {
        id: 'taskList',
        title: 'Task List',
        description: 'Track tasks with a to-do list',
        icon: 'CheckSquare',
        keywords: ['todo', 'task', 'checkbox', 'checklist'],
        action: (editor: EditorInstance) => {
            editor.chain().focus().toggleTaskList().run()
        },
    },
    {
        id: 'codeBlock',
        title: 'Code Block',
        description: 'Capture a code snippet',
        icon: 'Code',
        keywords: ['code', 'codeblock', 'snippet'],
        action: (editor: EditorInstance) => {
            editor.chain().focus().toggleCodeBlock().run()
        },
    },
    {
        id: 'blockquote',
        title: 'Blockquote',
        description: 'Insert a quote',
        icon: 'Quote',
        keywords: ['quote', 'blockquote'],
        action: (editor: EditorInstance) => {
            editor.chain().focus().toggleBlockquote().run()
        },
    },
    {
        id: 'divider',
        title: 'Divider',
        description: 'Visually divide blocks',
        icon: 'Minus',
        keywords: ['hr', 'divider', 'horizontal', 'rule', 'separator'],
        action: (editor: EditorInstance) => {
            editor.chain().focus().setHorizontalRule().run()
        },
    },
    {
        id: 'image',
        title: 'Image',
        description: 'Insert an image from URL',
        icon: 'Image',
        keywords: ['img', 'photo', 'picture', 'image'],
        action: (editor: EditorInstance) => {
            const url = window.prompt('Enter image URL:')
            if (url) {
                editor.chain().focus().setImage({ src: url }).run()
            }
        },
    },
    {
        id: 'youtube',
        title: 'YouTube Video',
        description: 'Embed a YouTube video',
        icon: 'Youtube',
        keywords: ['youtube', 'video', 'embed'],
        action: (editor: EditorInstance) => {
            const url = window.prompt('Enter YouTube URL:')
            if (url) {
                editor.commands.setYoutubeVideo({
                    src: url,
                    width: 640,
                    height: 360,
                })
            }
        },
    },
    {
        id: 'table',
        title: 'Table',
        description: 'Insert a table',
        icon: 'Table',
        keywords: ['table', 'grid', 'rows', 'columns'],
        action: (editor: EditorInstance) => {
            editor
                .chain()
                .focus()
                .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                .run()
        },
    },
    {
        id: 'callout',
        title: 'Callout',
        description: 'Insert a callout box',
        icon: 'AlertCircle',
        keywords: ['callout', 'alert', 'note', 'warning'],
        action: (editor: EditorInstance) => {
            editor
                .chain()
                .focus()
                .setParagraph()
                .insertContent('💡 ')
                .run()
        },
    },
]

/**
 * Configuration options for the SlashCommand extension
 */
export interface SlashCommandOptions {
    /**
     * Custom suggestion options
     */
    suggestion: Partial<SuggestionOptions>
    /**
     * Custom command items
     */
    items?: SlashCommandItem[]
}

/**
 * Slash command extension for TipTap editor
 * Shows a command palette when typing "/"
 */
export const SlashCommand = Extension.create<SlashCommandOptions>({
    name: 'slashCommand',

    addOptions() {
        return {
            items: defaultSlashCommands,
            suggestion: {
                char: '/',
                pluginKey: SlashCommandPluginKey,
                command: ({ editor, range, props }) => {
                    props.action(editor)
                    editor.chain().focus().deleteRange(range).run()
                },
            },
        }
    },

    addProseMirrorPlugins() {
        const items = this.options.items ?? defaultSlashCommands

        return [
            Suggestion({
                ...this.options.suggestion,
                editor: this.editor,
                items: ({ query }: { query: string }) => {
                    return items.filter((item: SlashCommandItem) => {
                        const searchQuery = query.toLowerCase()
                        const titleMatch = item.title.toLowerCase().includes(searchQuery)
                        const keywordMatch = item.keywords?.some((keyword: string) =>
                            keyword.toLowerCase().includes(searchQuery)
                        )
                        return titleMatch || keywordMatch
                    })
                },
            }),
        ]
    },
})

export default SlashCommand
