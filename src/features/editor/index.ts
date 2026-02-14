// Types
export type {
    EditorContent,
    EditorInstance,
    EditorProps,
    EditorToolbarProps,
    EditorBubbleMenuProps,
    SlashCommandItem,
    EditorStats,
    UseEditorOptions,
    UseEditorReturn,
} from './types'

// Hooks
export { useEditor } from './hooks/useEditor'
export {
    useKeyboardShortcuts,
    EDITOR_SHORTCUTS,
    ADMIN_SHORTCUTS,
    formatShortcut,
    getShortcutsByCategory,
    getGroupedShortcuts,
} from './hooks/useKeyboardShortcuts'
export type { KeyboardShortcut, UseKeyboardShortcutsOptions, UseKeyboardShortcutsReturn } from './hooks/useKeyboardShortcuts'

// Components
export { Editor } from './components/Editor'
export { EditorToolbar } from './components/EditorToolbar'
export { EditorBubbleMenu } from './components/EditorBubbleMenu'
export { SlashCommand as SlashCommandMenu } from './components/SlashCommand'

// Extensions
export { SlashCommand, defaultSlashCommands } from './extensions/slash-command'

// Utilities
export { generateHTMLFromJSON, generateHTMLWithShiki } from './utils/generateHTML'
export {
    markdownToJSON,
    jsonToMarkdown,
    readMarkdownFile,
    downloadMarkdown,
} from './utils/markdown'
