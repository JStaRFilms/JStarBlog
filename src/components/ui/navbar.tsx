'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ThemeToggle } from './theme-toggle'
import { Search, Menu, X } from 'lucide-react'
import { useState } from 'react'

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/tags', label: 'Topics' },
    { href: '/about', label: 'About' },
]

export function Navbar() {
    const pathname = usePathname()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-jstar-bg/80 backdrop-blur-md border-b border-white/5">
            <div className="container-blog h-16 flex items-center justify-between">
                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-2 group"
                >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-jstar-brass/20 to-jstar-purple/20 border border-white/10 flex items-center justify-center group-hover:border-jstar-brass/50 transition-colors">
                        <span className="font-heading font-bold text-jstar-brass">J★</span>
                    </div>
                    <span className="font-heading font-bold tracking-tight">J-Star Blog</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-jstar-muted">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`nav-link transition-colors ${pathname === link.href ? 'text-jstar-text' : 'hover:text-jstar-text'}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    {/* Search Button */}
                    <div className="relative hidden sm:block">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="bg-jstar-surface border border-white/5 rounded-full px-4 py-1.5 text-sm w-48 focus:w-64 transition-all focus:border-jstar-brass/50 focus:outline-none text-jstar-text placeholder-white/20"
                        />
                        <Search className="w-4 h-4 absolute right-3 top-2 text-white/20" />
                    </div>

                    {/* Theme Toggle */}
                    <ThemeToggle />

                    {/* Mobile Menu Toggle */}
                    <button
                        className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors md:hidden"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? (
                            <X className="h-4 w-4" />
                        ) : (
                            <Menu className="h-4 w-4" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-white/5 bg-jstar-surface">
                    <div className="container-blog py-4 flex flex-col gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                                    pathname === link.href
                                        ? 'bg-jstar-brass/10 text-jstar-brass'
                                        : 'text-jstar-muted hover:text-jstar-text hover:bg-white/5'
                                }`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    )
}
