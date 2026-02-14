import { createHighlighter, type Highlighter } from 'shiki'

/**
 * Singleton highlighter instance for better performance
 */
let highlighterInstance: Highlighter | null = null

/**
 * Get or create the Shiki highlighter instance
 */
async function getHighlighter(): Promise<Highlighter> {
    if (!highlighterInstance) {
        highlighterInstance = await createHighlighter({
            themes: ['github-dark', 'github-light'],
            langs: [
                'javascript',
                'typescript',
                'jsx',
                'tsx',
                'python',
                'rust',
                'go',
                'java',
                'c',
                'cpp',
                'csharp',
                'ruby',
                'php',
                'swift',
                'kotlin',
                'html',
                'css',
                'scss',
                'json',
                'yaml',
                'markdown',
                'bash',
                'shell',
                'sql',
                'docker',
                'dockerfile',
                'nginx',
                'xml',
                'toml',
                'ini',
                'diff',
            ],
        })
    }
    return highlighterInstance
}

/**
 * Highlight code using Shiki
 * 
 * @param code - The code string to highlight
 * @param lang - The language for syntax highlighting
 * @param theme - The theme to use (defaults to github-dark)
 * @returns The highlighted HTML string
 */
export async function highlightCode(
    code: string,
    lang: string = 'plaintext',
    theme: 'github-dark' | 'github-light' = 'github-dark'
): Promise<string> {
    try {
        const highlighter = await getHighlighter()

        // Normalize language name
        const normalizedLang = normalizeLanguage(lang)

        // Check if language is supported, fallback to plaintext
        const loadedLangs = highlighter.getLoadedLanguages()
        const finalLang = loadedLangs.includes(normalizedLang) ? normalizedLang : 'plaintext'

        const html = highlighter.codeToHtml(code, {
            lang: finalLang,
            theme,
        })

        return html
    } catch (error) {
        console.error('Failed to highlight code:', error)
        // Return escaped code in a pre tag as fallback
        return `<pre><code>${escapeHtml(code)}</code></pre>`
    }
}

/**
 * Highlight code and return with metadata (language label, line count)
 */
export async function highlightCodeWithMeta(
    code: string,
    lang: string = 'plaintext',
    theme: 'github-dark' | 'github-light' = 'github-dark'
): Promise<{ html: string; language: string; lineCount: number }> {
    const html = await highlightCode(code, lang, theme)
    const normalizedLang = normalizeLanguage(lang)
    const lineCount = code.split('\n').length

    return {
        html,
        language: normalizedLang,
        lineCount,
    }
}

/**
 * Normalize language names to Shiki-compatible names
 */
function normalizeLanguage(lang: string): string {
    const langMap: Record<string, string> = {
        'js': 'javascript',
        'ts': 'typescript',
        'py': 'python',
        'rb': 'ruby',
        'sh': 'bash',
        'shell': 'bash',
        'zsh': 'bash',
        'yml': 'yaml',
        'md': 'markdown',
        'c++': 'cpp',
        'c#': 'csharp',
        'cs': 'csharp',
        'docker': 'dockerfile',
    }

    const normalized = lang.toLowerCase().trim()
    return langMap[normalized] || normalized
}

/**
 * Escape HTML special characters
 */
function escapeHtml(text: string): string {
    return text
        .replace(/&/g, '&')
        .replace(/</g, '<')
        .replace(/>/g, '>')
        .replace(/"/g, '"')
        .replace(/'/g, '&#039;')
}

/**
 * Generate CSS variables for Shiki theming
 * This can be used to support both light and dark modes
 */
export function getShikiThemeCss(): string {
    return `
/* Shiki code block theming */
.shiki {
    background-color: var(--shiki-bg, #1e1e1e) !important;
    padding: 1rem;
    border-radius: 0.5rem;
    overflow-x: auto;
    font-size: 0.875rem;
    line-height: 1.5;
}

.shiki code {
    display: block;
    font-family: 'Fira Code', 'JetBrains Mono', 'Consolas', monospace;
}

/* Light mode overrides */
@media (prefers-color-scheme: light) {
    .shiki {
        background-color: var(--shiki-bg-light, #f6f8fa) !important;
    }
}

.dark .shiki {
    background-color: var(--shiki-bg-dark, #1e1e1e) !important;
}

/* Code block container */
.code-block-wrapper {
    position: relative;
    margin: 1.5rem 0;
}

.code-block-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 1rem;
    background-color: rgba(0, 0, 0, 0.1);
    border-radius: 0.5rem 0.5rem 0 0;
    font-size: 0.75rem;
    color: #888;
}

.code-block-language {
    text-transform: uppercase;
    font-weight: 500;
    letter-spacing: 0.05em;
}

.code-block-copy {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.25rem 0.5rem;
    background: transparent;
    border: 1px solid rgba(136, 136, 136, 0.3);
    border-radius: 0.25rem;
    color: #888;
    cursor: pointer;
    font-size: 0.75rem;
    transition: all 0.2s;
}

.code-block-copy:hover {
    background: rgba(136, 136, 136, 0.1);
    color: #aaa;
}

.code-block-wrapper .shiki {
    margin-top: 0;
    border-radius: 0 0 0.5rem 0.5rem;
}
`
}
