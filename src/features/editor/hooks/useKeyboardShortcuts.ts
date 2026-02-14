'use client'

import { useEffect, useCallback } from 'react'
import type { Editor } from '@tiptap/react'

/**
 * Keyboard shortcut definition
 */
export interface KeyboardShortcut {
    key: string
    modifiers: ('ctrl' | 'alt' | 'shift' | 'meta')[]
    description: string
    action: string
    category: 'format' | 'insert' | 'navigation' | 'admin'
}

/**
 * All available keyboard shortcuts in the editor
 * Note: TipTap StarterKit provides built-in shortcuts for most formatting
 */
export const EDITOR_SHORTCUTS: KeyboardShortcut[] = [
    // Formatting shortcuts (built into TipTap StarterKit)
    { key: 'b', modifiers: ['ctrl'], description: 'Bold', action: 'toggleBold', category: 'format' },
    { key: 'i', modifiers: ['ctrl'], description: 'Italic', action: 'toggleItalic', category: 'format' },
    { key: 'u', modifiers: ['ctrl'], description: 'Underline', action: 'toggleUnderline', category: 'format' },
    { key: 'k', modifiers: ['ctrl'], description: 'Add Link', action: 'setLink', category: 'format' },
    { key: 'e', modifiers: ['ctrl'], description: 'Code', action: 'toggleCode', category: 'format' },
    { key: '`', modifiers: ['ctrl'], description: 'Code Block', action: 'toggleCodeBlock', category: 'format' },
    { key: 's', modifiers: ['ctrl'], description: 'Strikethrough', action: 'toggleStrike', category: 'format' },
    { key: 'z', modifiers: ['ctrl'], description: 'Undo', action: 'undo', category: 'format' },
    { key: 'z', modifiers: ['ctrl', 'shift'], description: 'Redo', action: 'redo', category: 'format' },

    // Heading shortcuts
    { key: '1', modifiers: ['ctrl', 'alt'], description: 'Heading 1', action: 'toggleHeading1', category: 'format' },
    { key: '2', modifiers: ['ctrl', 'alt'], description: 'Heading 2', action: 'toggleHeading2', category: 'format' },
    { key: '3', modifiers: ['ctrl', 'alt'], description: 'Heading 3', action: 'toggleHeading3', category: 'format' },
    { key: '0', modifiers: ['ctrl', 'alt'], description: 'Paragraph', action: 'setParagraph', category: 'format' },

    // Insert shortcuts
    { key: '.', modifiers: ['ctrl', 'alt'], description: 'Bullet List', action: 'toggleBulletList', category: 'insert' },
    { key: '7', modifiers: ['ctrl', 'alt'], description: 'Ordered List', action: 'toggleOrderedList', category: 'insert' },
    { key: 'Enter', modifiers: ['ctrl', 'shift'], description: 'Horizontal Rule', action: 'setHorizontalRule', category: 'insert' },

    // Navigation shortcuts
    { key: 'ArrowUp', modifiers: ['alt'], description: 'Go to start', action: 'focusStart', category: 'navigation' },
    { key: 'ArrowDown', modifiers: ['alt'], description: 'Go to end', action: 'focusEnd', category: 'navigation' },
]

/**
 * Admin-level shortcuts (for post management)
 */
export const ADMIN_SHORTCUTS: KeyboardShortcut[] = [
    { key: 's', modifiers: ['ctrl'], description: 'Save post', action: 'savePost', category: 'admin' },
    { key: 'n', modifiers: ['ctrl', 'shift'], description: 'New post', action: 'newPost', category: 'admin' },
]

/**
 * Format a keyboard shortcut for display
 */
export function formatShortcut(shortcut: KeyboardShortcut): string {
    const modifierMap: Record<string, string> = {
        ctrl: 'Ctrl',
        alt: 'Alt',
        shift: 'Shift',
        meta: 'Cmd',
    }

    const parts = [...shortcut.modifiers.map(m => modifierMap[m] ?? m), shortcut.key.toUpperCase()]
    return parts.join(' + ')
}

/**
 * Get shortcuts by category
 */
export function getShortcutsByCategory(category: KeyboardShortcut['category']): KeyboardShortcut[] {
    return EDITOR_SHORTCUTS.filter(s => s.category === category)
}

/**
 * Hook options
 */
export interface UseKeyboardShortcutsOptions {
    editor: Editor | null
    onSave?: () => void
    onNewPost?: () => void
    enabled?: boolean
}

/**
 * Hook return type
 */
export interface UseKeyboardShortcutsReturn {
    shortcuts: typeof EDITOR_SHORTCUTS
    adminShortcuts: typeof ADMIN_SHORTCUTS
    formatShortcut: typeof formatShortcut
    getShortcutsByCategory: typeof getShortcutsByCategory
}

/**
 * Custom hook for managing keyboard shortcuts in the editor
 * 
 * TipTap StarterKit already handles most formatting shortcuts internally.
 * This hook provides:
 * 1. A reference of all available shortcuts for help dialogs
 * 2. Custom admin shortcuts (save, new post)
 * 
 * @param options - Hook options including editor instance and callbacks
 * @returns Shortcuts reference and utility functions
 */
export function useKeyboardShortcuts(options: UseKeyboardShortcutsOptions): UseKeyboardShortcutsReturn {
    const { editor, onSave, onNewPost, enabled = true } = options

    // Handle admin keyboard shortcuts
    const handleKeyDown = useCallback(
        (event: KeyboardEvent) => {
            if (!enabled) return

            // Ctrl+S for save (prevent browser default)
            if ((event.ctrlKey || event.metaKey) && event.key === 's') {
                // Only trigger if we're not in an input field
                const target = event.target as HTMLElement
                const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA'

                if (!isInput && onSave) {
                    event.preventDefault()
                    onSave()
                }
            }

            // Ctrl+Shift+N for new post
            if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'N') {
                event.preventDefault()
                if (onNewPost) {
                    onNewPost()
                }
            }
        },
        [enabled, onSave, onNewPost]
    )

    // Set up global keyboard event listener
    useEffect(() => {
        if (!enabled) return

        window.addEventListener('keydown', handleKeyDown)
        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [enabled, handleKeyDown])

    return {
        shortcuts: EDITOR_SHORTCUTS,
        adminShortcuts: ADMIN_SHORTCUTS,
        formatShortcut,
        getShortcutsByCategory,
    }
}

/**
 * Get all shortcuts grouped by category
 */
export function getGroupedShortcuts(): Record<KeyboardShortcut['category'], KeyboardShortcut[]> {
    return {
        format: getShortcutsByCategory('format'),
        insert: getShortcutsByCategory('insert'),
        navigation: getShortcutsByCategory('navigation'),
        admin: ADMIN_SHORTCUTS,
    }
}
