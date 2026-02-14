import type { Metadata } from 'next'
import { Syne, Manrope, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const syne = Syne({
    subsets: ['latin'],
    variable: '--font-heading',
    display: 'swap',
})

const manrope = Manrope({
    subsets: ['latin'],
    variable: '--font-body',
    display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    variable: '--font-mono',
    display: 'swap',
})

export const metadata: Metadata = {
    title: {
        default: 'J-Star Blog',
        template: '%s — J-Star Blog',
    },
    description: 'The Creative Constellation - Explorer of code, sound, and story. Documenting the journey through full-stack architecture, jazz improvisation, and the art of the cube.',
    keywords: ['blog', 'developer', 'programming', 'tech', 'articles', 'creative', 'code', 'music', 'filmmaking'],
    authors: [{ name: 'John Star' }],
    creator: 'John Star',
    alternates: {
        types: {
            'application/rss+xml': '/api/feed',
        },
    },
    openGraph: {
        type: 'website',
        locale: 'en_US',
        title: 'J-Star Blog',
        description: 'The Creative Constellation - Explorer of code, sound, and story.',
        siteName: 'J-Star Blog',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'J-Star Blog',
        description: 'The Creative Constellation - Explorer of code, sound, and story.',
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html
            lang="en"
            className={`${syne.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
            suppressHydrationWarning
        >
            <body className="font-body antialiased grain">
                <ThemeProvider>
                    {children}
                    <Toaster richColors position="bottom-right" />
                </ThemeProvider>
            </body>
        </html>
    )
}
