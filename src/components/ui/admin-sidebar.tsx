'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { LayoutDashboard, FileEdit, Tag, FolderOpen, ImageIcon, ExternalLink } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { Menu } from 'lucide-react'
import { useState } from 'react'
import { ThemeToggle } from './theme-toggle'

const sidebarLinks = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/posts', label: 'Posts', icon: FileEdit },
    { href: '/admin/tags', label: 'Tags', icon: Tag },
    { href: '/admin/categories', label: 'Categories', icon: FolderOpen },
    { href: '/admin/media', label: 'Media', icon: ImageIcon },
]

function SidebarContent({ onLinkClick }: { onLinkClick?: () => void }) {
    const pathname = usePathname()

    return (
        <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="h-16 flex items-center px-6 border-b border-jstar-border">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-jstar-brass/20 to-jstar-purple/20 border border-jstar-border flex items-center justify-center mr-3">
                    <span className="font-heading font-bold text-jstar-brass">J★</span>
                </div>
                <span className="font-heading font-bold tracking-tight">Admin</span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-6 space-y-1 overflow-y-auto scrollbar-thin">
                {sidebarLinks.map((link) => {
                    const Icon = link.icon
                    const isActive = pathname === link.href

                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={onLinkClick}
                            className={cn(
                                'flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors',
                                isActive
                                    ? 'nav-item active'
                                    : 'text-jstar-muted hover:text-jstar-text hover:bg-white/5'
                            )}
                        >
                            <Icon className="h-5 w-5" />
                            {link.label}
                        </Link>
                    )
                })}
            </nav>

            {/* Bottom Section */}
            <div className="p-4 border-t border-jstar-border space-y-4">
                {/* Theme Toggle */}
                <div className="flex items-center justify-between px-2">
                    <span className="text-xs text-jstar-muted font-medium">Theme</span>
                    <ThemeToggle />
                </div>

                {/* View Blog Link */}
                <Link
                    href="/"
                    target="_blank"
                    className="flex items-center gap-2 px-2 py-2 text-sm text-jstar-muted hover:text-jstar-brass transition-colors"
                >
                    <ExternalLink className="h-4 w-4" />
                    View Blog
                </Link>

                {/* User Section */}
                <div className="flex items-center gap-3 pt-2 border-t border-jstar-border">
                    <div className="w-8 h-8 rounded-full bg-jstar-brass flex items-center justify-center font-bold text-jstar-bg text-xs">
                        JS
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-jstar-text truncate">John Star</p>
                        <p className="text-xs text-jstar-muted truncate">john@jstar.com</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export function AdminSidebar() {
    const [open, setOpen] = useState(false)

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col bg-jstar-surface border-r border-jstar-border">
                <SidebarContent />
            </aside>

            {/* Mobile Sidebar (Sheet) */}
            <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                    <button className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 rounded-lg bg-jstar-surface border border-jstar-border flex items-center justify-center">
                        <Menu className="h-5 w-5 text-jstar-text" />
                        <span className="sr-only">Toggle sidebar</span>
                    </button>
                </SheetTrigger>
                <SheetContent side="left" className="p-0 w-64 bg-jstar-surface border-jstar-border">
                    <SheetTitle className="sr-only">Navigation</SheetTitle>
                    <SidebarContent onLinkClick={() => setOpen(false)} />
                </SheetContent>
            </Sheet>
        </>
    )
}
