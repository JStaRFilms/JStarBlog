import { generateHTML } from '@tiptap/core'
import { defaultMarkdownParser, MarkdownParser } from '@tiptap/pm/markdown'
import { Schema } from '@tiptap/pm/model'
import { schema as basicSchema } from '@tiptap/pm/schema-basic'
import { addListNodes } from '@tiptap/pm/schema-list'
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

const lowlight = createLowlight(common)

/**
 * TipTap extensions used for markdown conversion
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
    }),
    Link.configure({
        openOnClick: false,
    }),
    Youtube.configure({
        controls: true,
        nocookie: true,
    }),
    TaskList,
    TaskItem,
    Table.configure({
        resizable: true,
    }),
    TableRow,
    TableCell,
    TableHeader,
    HorizontalRule,
    Underline,
    TextAlign.configure({
        types: ['heading', 'paragraph'],
    }),
    Typography,
]

/**
 * Convert Markdown string to TipTap JSON content
 * 
 * @param markdown - The markdown string to convert
 * @returns TipTap JSON content or null if conversion fails
 */
export function markdownToJSON(markdown: string): EditorContent | null {
    try {
        // Create a custom schema that includes all our node types
        const schema = new Schema({
            nodes: addListNodes(basicSchema.spec.nodes, 'paragraph block*', 'block'),
            marks: basicSchema.spec.marks,
        })

        // Parse markdown to ProseMirror document
        const parser = new MarkdownParser(schema, defaultMarkdownParser.tokenizer, {
            ...defaultMarkdownParser.tokens,
            // Handle code blocks with language
            fence: {
                block: 'code_block',
                getAttrs: (tok: { info: string }) => ({ language: tok.info || 'plaintext' }),
            },
            // Handle images
            image: {
                node: 'image',
                getAttrs: (tok: { attrGet: (name: string) => string | null }) => ({
                    src: tok.attrGet('src'),
                    alt: tok.attrGet('title') || tok.attrGet('alt'),
                    title: tok.attrGet('title'),
                }),
            },
        })

        const doc = parser.parse(markdown)

        // Convert to JSON
        return doc.toJSON() as EditorContent
    } catch (error) {
        console.error('Failed to parse markdown:', error)
        return null
    }
}

/**
 * Convert TipTap JSON content to Markdown string
 * 
 * @param json - The TipTap JSON content to convert
 * @returns Markdown string or empty string if conversion fails
 */
export function jsonToMarkdown(json: EditorContent): string {
    try {
        // Generate HTML first
        const html = generateHTML(json, extensions)

        // Convert HTML to Markdown using DOM parsing
        const markdown = htmlToMarkdown(html)

        return markdown
    } catch (error) {
        console.error('Failed to convert to markdown:', error)
        return ''
    }
}

/**
 * Convert HTML string to Markdown
 * Simple implementation that handles common elements
 * Uses [\s\S] instead of . with s flag for ES2017 compatibility
 */
function htmlToMarkdown(html: string): string {
    let markdown = html

    // Headings
    markdown = markdown.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '# $1\n\n')
    markdown = markdown.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '## $1\n\n')
    markdown = markdown.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '### $1\n\n')

    // Bold and italic
    markdown = markdown.replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, '**$1**')
    markdown = markdown.replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, '**$1**')
    markdown = markdown.replace(/<em[^>]*>([\s\S]*?)<\/em>/gi, '*$1*')
    markdown = markdown.replace(/<i[^>]*>([\s\S]*?)<\/i>/gi, '*$1*')

    // Strikethrough
    markdown = markdown.replace(/<s[^>]*>([\s\S]*?)<\/s>/gi, '~~$1~~')
    markdown = markdown.replace(/<del[^>]*>([\s\S]*?)<\/del>/gi, '~~$1~~')

    // Inline code
    markdown = markdown.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, '`$1`')

    // Code blocks
    markdown = markdown.replace(/<pre[^>]*><code[^>]*class="language-(\w+)"[^>]*>([\s\S]*?)<\/code><\/pre>/gi, '```$1\n$2\n```\n\n')
    markdown = markdown.replace(/<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/gi, '```\n$1\n```\n\n')

    // Links
    markdown = markdown.replace(/<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)')

    // Images
    markdown = markdown.replace(/<img[^>]*src="([^"]*)"[^>]*alt="([^"]*)"[^>]*\/?>/gi, '![$2]($1)')
    markdown = markdown.replace(/<img[^>]*src="([^"]*)"[^>]*\/?>/gi, '![]($1)')

    // Lists
    markdown = markdown.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, '$1\n')
    markdown = markdown.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, '$1\n')
    markdown = markdown.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n')

    // Blockquotes
    markdown = markdown.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, content) => {
        const lines = content.trim().split('\n')
        return lines.map((line: string) => `> ${line}`).join('\n') + '\n\n'
    })

    // Horizontal rules
    markdown = markdown.replace(/<hr\s*\/?>/gi, '\n---\n\n')

    // Paragraphs
    markdown = markdown.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, '$1\n\n')

    // Line breaks
    markdown = markdown.replace(/<br\s*\/?>/gi, '\n')

    // YouTube embeds - convert to link
    markdown = markdown.replace(/<iframe[^>]*src="[^"]*youtube\.com\/embed\/([^"]*)"[^>]*><\/iframe>/gi, '\n[YouTube Video](https://youtube.com/watch?v=$1)\n\n')

    // Remove remaining HTML tags
    markdown = markdown.replace(/<[^>]+>/g, '')

    // Decode HTML entities
    markdown = markdown.replace(/&nbsp;/g, ' ')
    markdown = markdown.replace(/&/g, '&')
    markdown = markdown.replace(/</g, '<')
    markdown = markdown.replace(/>/g, '>')
    markdown = markdown.replace(/"/g, '"')

    // Clean up extra whitespace
    markdown = markdown.replace(/\n{3,}/g, '\n\n')
    markdown = markdown.trim()

    return markdown
}

/**
 * Read a markdown file and return its content
 * For use in browser environments with File API
 */
export async function readMarkdownFile(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result as string)
        reader.onerror = () => reject(new Error('Failed to read file'))
        reader.readAsText(file)
    })
}

/**
 * Download content as a markdown file
 */
export function downloadMarkdown(markdown: string, filename: string = 'post.md'): void {
    const blob = new Blob([markdown], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
}
