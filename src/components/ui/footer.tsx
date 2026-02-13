import Link from 'next/link'

const footerLinks = {
    blog: [
        { href: '/', label: 'Home' },
        { href: '/tags', label: 'Tags' },
        { href: '/categories', label: 'Categories' },
    ],
    admin: [
        { href: '/admin', label: 'Dashboard' },
        { href: '/admin/posts', label: 'Posts' },
    ],
}

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="border-t bg-muted/30">
            <div className="container-wide py-12">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                            <span className="gradient-text">J-Star</span>
                            <span className="text-muted-foreground font-normal">Blog</span>
                        </Link>
                        <p className="mt-4 text-sm text-muted-foreground max-w-md">
                            A Notion-style blog platform for developers and creators. 
                            Write, publish, and share your thoughts with the world.
                        </p>
                    </div>

                    {/* Blog Links */}
                    <div>
                        <h3 className="font-semibold mb-4">Blog</h3>
                        <ul className="space-y-3">
                            {footerLinks.blog.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Admin Links */}
                    <div>
                        <h3 className="font-semibold mb-4">Admin</h3>
                        <ul className="space-y-3">
                            {footerLinks.admin.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-muted-foreground">
                            © {currentYear} J-Star Blog. All rights reserved.
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>Built with Next.js & Tailwind CSS</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
