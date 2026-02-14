import { generateHTML as tiptapGenerateHTML } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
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
import { common, createLowlight } from 'lowlight'
import type { EditorContent } from '../types'
import { highlightCodeWithMeta } from './shiki'

const lowlight = createLowlight(common)

/**
 * Array of all TipTap extensions used in the editor.
 * Used for generating HTML from JSON content on the server.
 */
const extensions = [
    StarterKit.configure({
        heading: {
            levels: [1, 2, 3],
        },
        codeBlock: false,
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
]

/**
 * Generate HTML from TipTap JSON content.
 * This is useful for rendering content on the server (SSR/SSG).
 *
 * @param json - The TipTap JSON content
 * @returns The generated HTML string
 */
export function generateHTMLFromJSON(json: EditorContent): string {
    try {
        return tiptapGenerateHTML(json, extensions)
    } catch (error) {
        console.error('Failed to generate HTML from JSON:', error)
        return ''
    }
}

/**
 * Extract code blocks from TipTap JSON content
 */
function extractCodeBlocks(json: EditorContent): Array<{ code: string; language: string; index: number }> {
    const blocks: Array<{ code: string; language: string; index: number }> = []
    let index = 0

    function traverse(node: EditorContent) {
        if (node.type === 'codeBlock') {
            const code = node.content?.map(c => c.text || '').join('') || ''
            const language = node.attrs?.language || 'plaintext'
            blocks.push({ code, language, index: index++ })
        }
        if (node.content) {
            node.content.forEach(traverse)
        }
    }

    traverse(json)
    return blocks
}

/**
 * Generate HTML from TipTap JSON content with Shiki syntax highlighting.
 * This is an async version that uses Shiki for server-side code highlighting.
 *
 * @param json - The TipTap JSON content
 * @returns Promise resolving to the generated HTML string with highlighted code blocks
 */
export async function generateHTMLWithShiki(json: EditorContent): Promise<string> {
    try {
        // First generate the base HTML
        let html = tiptapGenerateHTML(json, extensions)

        // Find all pre > code elements and replace with Shiki-highlighted versions
        const codeBlockRegex = /<pre><code(?:\s+class="language-(\w+)")?>([\s\S]*?)<\/code><\/pre>/g
        const matches = [...html.matchAll(codeBlockRegex)]

        for (const match of matches) {
            const language = match[1] || 'plaintext'
            const code = decodeHTMLEntities(match[2])

            try {
                const highlighted = await highlightCodeWithMeta(code, language)
                // Wrap in a div with data attributes for the CodeBlock component
                const wrapped = `<div class="shiki-code-block" data-language="${language}">${highlighted}</div>`
                html = html.replace(match[0], wrapped)
            } catch {
                // If highlighting fails, keep the original
                console.error(`Failed to highlight code block with language: ${language}`)
            }
        }

        return html
    } catch (error) {
        console.error('Failed to generate HTML from JSON:', error)
        return ''
    }
}

/**
 * Decode HTML entities in code blocks
 */
function decodeHTMLEntities(html: string): string {
    return html
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, ' ')
}
