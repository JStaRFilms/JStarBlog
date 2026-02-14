import { Node, mergeAttributes } from '@tiptap/core'

/**
 * Twitter/X Embed Extension for TipTap
 * 
 * Allows embedding Twitter/X tweets by URL.
 * Uses the Twitter embed iframe format.
 */
export const TwitterEmbed = Node.create({
    name: 'twitterEmbed',
    group: 'block',
    atom: true,
    draggable: true,

    addAttributes() {
        return {
            url: {
                default: null,
            },
            tweetId: {
                default: null,
            },
        }
    },

    parseHTML() {
        return [
            {
                tag: 'div[data-twitter-embed]',
            },
            {
                tag: 'blockquote[data-twitter-embed]',
            },
        ]
    },

    renderHTML({ node, HTMLAttributes }) {
        const tweetId = node.attrs.tweetId || extractTweetId(node.attrs.url)

        return [
            'div',
            mergeAttributes(HTMLAttributes, {
                'data-twitter-embed': '',
                'data-tweet-id': tweetId,
                class: 'twitter-embed-wrapper not-prose my-6',
            }),
            [
                'blockquote',
                {
                    class: 'twitter-tweet',
                    'data-theme': 'dark',
                },
                [
                    'a',
                    {
                        href: node.attrs.url || `https://twitter.com/x/status/${tweetId}`,
                    },
                ],
            ],
        ]
    },

    addNodeView() {
        return ({ node }) => {
            const tweetId = node.attrs.tweetId || extractTweetId(node.attrs.url)

            const wrapper = document.createElement('div')
            wrapper.className = 'twitter-embed-wrapper not-prose my-6'
            wrapper.setAttribute('data-twitter-embed', '')
            wrapper.setAttribute('data-tweet-id', tweetId)

            const blockquote = document.createElement('blockquote')
            blockquote.className = 'twitter-tweet'
            blockquote.setAttribute('data-theme', 'dark')

            const link = document.createElement('a')
            link.href = node.attrs.url || `https://twitter.com/x/status/${tweetId}`
            link.textContent = 'View Tweet'

            blockquote.appendChild(link)
            wrapper.appendChild(blockquote)

            // Load Twitter widgets script if not already loaded
            if (typeof window !== 'undefined' && !document.querySelector('script[src*="platform.twitter.com/widgets.js"]')) {
                const script = document.createElement('script')
                script.src = 'https://platform.twitter.com/widgets.js'
                script.async = true
                script.charset = 'utf-8'
                document.body.appendChild(script)
            }

            return {
                dom: wrapper,
            }
        }
    },
})

/**
 * Extract tweet ID from Twitter URL
 */
function extractTweetId(url: string | null): string {
    if (!url) return ''

    // Match patterns like:
    // https://twitter.com/username/status/1234567890
    // https://x.com/username/status/1234567890
    const match = url.match(/(?:twitter\.com|x\.com)\/\w+\/status\/(\d+)/)
    return match ? match[1] : ''
}

/**
 * Command to insert a Twitter embed
 */
export function insertTwitterEmbed(url: string) {
    return (editor: { commands: { insertContent: (content: unknown) => void } }) => {
        const tweetId = extractTweetId(url)
        if (!tweetId) return false

        editor.commands.insertContent({
            type: 'twitterEmbed',
            attrs: {
                url,
                tweetId,
            },
        })
        return true
    }
}

export default TwitterEmbed
