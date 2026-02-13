import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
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
        template: '%s | J-Star Blog',
    },
    description: 'A Notion-style blog platform for developers and creators',
    keywords: ['blog', 'developer', 'programming', 'tech', 'articles'],
    authors: [{ name: 'J-Star' }],
    creator: 'J-Star',
    openGraph: {
        type: 'website',
        locale: 'en_US',
        title: 'J-Star Blog',
        description: 'A Notion-style blog platform for developers and creators',
        siteName: 'J-Star Blog',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'J-Star Blog',
        description: 'A Notion-style blog platform for developers and creators',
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
            className={`${inter.variable} ${jetbrainsMono.variable}`}
            suppressHydrationWarning
        >
            <body className="font-sans antialiased">
                <ThemeProvider>
                    {children}
                    <Toaster richColors position="bottom-right" />
                </ThemeProvider>
            </body>
        </html>
    )
}
