import type { Editor } from '@tiptap/react'
import type { JSONContent } from '@tiptap/core'

/**
 * TipTap JSON content type for storing in the database
 */
export type EditorContent = JSONContent

/**
 * Editor instance type
 */
export type EditorInstance = Editor

/**
 * Props for the Editor component
 */
export interface EditorProps {
    /** Initial content as TipTap JSON */
    content?: EditorContent | null
    /** Callback when content changes (HTML) */
    onChange?: (html: string) => void
    /** Callback when content changes (JSON) */
    onJSONChange?: (json: EditorContent) => void
    /** Callback when stats change */
    onStatsChange?: (stats: EditorStats) => void
    /** Placeholder text when editor is empty */
    placeholder?: string
    /** Whether the editor is editable */
    editable?: boolean
    /** Whether to autofocus the editor */
    autofocus?: boolean
    /** Whether to show the toolbar */
    showToolbar?: boolean
    /** Whether to show the bubble menu */
    showBubbleMenu?: boolean
    /** Whether to enable slash commands */
    enableSlashCommands?: boolean
    /** Maximum character limit */
    characterLimit?: number
    /** Additional CSS classes for container */
    className?: string
    /** Additional CSS classes for editor content */
    editorClassName?: string
}

/**
 * Props for the EditorToolbar component
 */
export interface EditorToolbarProps {
    editor: EditorInstance
}

/**
 * Props for the EditorBubbleMenu component
 */
export interface EditorBubbleMenuProps {
    editor: EditorInstance
}

/**
 * Slash command item definition
 */
export interface SlashCommandItem {
    /** Unique identifier for the command */
    id: string
    /** Display title */
    title: string
    /** Description shown in the command palette */
    description: string
    /** Icon name (lucide-react) */
    icon: string
    /** Keywords for search */
    keywords?: string[]
    /** Function to execute the command */
    action: (editor: EditorInstance) => void
}

/**
 * Editor statistics
 */
export interface EditorStats {
    /** Total character count */
    characters: number
    /** Total word count */
    words: number
}

/**
 * Options for the useEditor hook
 */
export interface UseEditorOptions {
    /** Initial content */
    content?: EditorContent | null
    /** Placeholder text */
    placeholder?: string
    /** Whether the editor is editable */
    editable?: boolean
    /** Whether to autofocus the editor */
    autofocus?: boolean
    /** Callback when content changes */
    onUpdate?: (props: { editor: EditorInstance }) => void
    /** Maximum character limit */
    characterLimit?: number
    /** Whether to enable slash commands */
    enableSlashCommands?: boolean
}

/**
 * Return type for the useEditor hook
 */
export interface UseEditorReturn {
    editor: EditorInstance | null
    getJSON: () => EditorContent
    getHTML: () => string
    getStats: () => EditorStats
    setContent: (content: EditorContent) => void
    clearContent: () => void
    focus: () => void
}
