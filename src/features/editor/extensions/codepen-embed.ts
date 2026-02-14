import { Node, mergeAttributes } from '@tiptap/core'

/**
 * CodePen Embed Extension for TipTap
 * 
 * Allows embedding CodePen pens by URL.
 * Uses the CodePen iframe embed format.
 */
export const CodePenEmbed = Node.create({
    name: 'codePenEmbed',
    group: 'block',
    atom: true,
    draggable: true,

    addAttributes() {
        return {
            url: {
                default: null,
            },
            penId: {
                default: null,
            },
            userId: {
                default: null,
            },
            height: {
                default: 400,
            },
            theme: {
                default: 'dark',
            },
        }
    },

    parseHTML() {
        return [
            {
                tag: 'div[data-codepen-embed]',
            },
            {
                tag: 'iframe[data-codepen-embed]',
            },
        ]
    },

    renderHTML({ node, HTMLAttributes }) {
        const { penId, userId, height, theme } = node.attrs
        const embedUrl = `https://codepen.io/${userId}/embed/${penId}?height=${height}&theme-id=${theme === 'dark' ? 'dark' : 'default'}&default-tab=result`

        return [
            'div',
            mergeAttributes(HTMLAttributes, {
                'data-codepen-embed': '',
                class: 'codepen-embed-wrapper not-prose my-6',
            }),
            [
                'iframe',
                {
                    src: embedUrl,
                    height: height.toString(),
                    scrolling: 'no',
                    frameborder: '0',
                    allowtransparency: 'true',
                    allowfullscreen: 'true',
                    class: 'w-full rounded-lg',
                    style: `height: ${height}px;`,
                },
            ],
        ]
    },

    addNodeView() {
        return ({ node }) => {
            const { penId, userId, height, theme } = node.attrs
            const embedUrl = `https://codepen.io/${userId}/embed/${penId}?height=${height}&theme-id=${theme === 'dark' ? 'dark' : 'default'}&default-tab=result`

            const wrapper = document.createElement('div')
            wrapper.className = 'codepen-embed-wrapper not-prose my-6'
            wrapper.setAttribute('data-codepen-embed', '')

            const iframe = document.createElement('iframe')
            iframe.src = embedUrl
            iframe.height = height.toString()
            iframe.setAttribute('scrolling', 'no')
            iframe.setAttribute('frameborder', '0')
            iframe.setAttribute('allowtransparency', 'true')
            iframe.setAttribute('allowfullscreen', 'true')
            iframe.className = 'w-full rounded-lg'
            iframe.style.height = `${height}px`

            wrapper.appendChild(iframe)

            return {
                dom: wrapper,
            }
        }
    },
})

/**
 * Extract CodePen info from URL
 */
function extractCodePenInfo(url: string): { userId: string; penId: string } | null {
    // Match patterns like:
    // https://codepen.io/username/pen/penId
    // https://codepen.io/username/pen/penId/
    const match = url.match(/codepen\.io\/([^/]+)\/pen\/([^/?]+)/)
    if (match) {
        return {
            userId: match[1],
            penId: match[2],
        }
    }
    return null
}

/**
 * Command to insert a CodePen embed
 */
export function insertCodePenEmbed(url: string, options?: { height?: number; theme?: 'dark' | 'light' }) {
    return (editor: { commands: { insertContent: (content: unknown) => void } }) => {
        const info = extractCodePenInfo(url)
        if (!info) return false

        editor.commands.insertContent({
            type: 'codePenEmbed',
            attrs: {
                url,
                userId: info.userId,
                penId: info.penId,
                height: options?.height ?? 400,
                theme: options?.theme ?? 'dark',
            },
        })
        return true
    }
}

export default CodePenEmbed
