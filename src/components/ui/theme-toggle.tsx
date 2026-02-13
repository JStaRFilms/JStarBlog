'use client'

import { useTheme } from 'next-themes'
import { Moon, Sun, Monitor } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function ThemeToggle() {
    const { setTheme, theme, resolvedTheme } = useTheme()
    const isDark = resolvedTheme === 'dark'

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                    aria-label="Toggle theme"
                >
                    <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-jstar-brass" />
                    <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-jstar-brass" />
                    <span className="sr-only">Toggle theme</span>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-36 bg-jstar-card border-jstar-border">
                <DropdownMenuItem
                    onClick={() => setTheme('light')}
                    className="flex items-center gap-2 cursor-pointer hover:bg-white/5 focus:bg-white/5"
                >
                    <Sun className="h-4 w-4" />
                    <span>Light</span>
                    {theme === 'light' && (
                        <span className="ml-auto text-xs text-jstar-brass">✓</span>
                    )}
                </DropdownMenuItem>
                <DropdownMenuItem
                    onClick={() => setTheme('dark')}
                    className="flex items-center gap-2 cursor-pointer hover:bg-white/5 focus:bg-white/5"
                >
                    <Moon className="h-4 w-4" />
                    <span>Dark</span>
                    {theme === 'dark' && (
                        <span className="ml-auto text-xs text-jstar-brass">✓</span>
                    )}
                </DropdownMenuItem>
                <DropdownMenuItem
                    onClick={() => setTheme('system')}
                    className="flex items-center gap-2 cursor-pointer hover:bg-white/5 focus:bg-white/5"
                >
                    <Monitor className="h-4 w-4" />
                    <span>System</span>
                    {theme === 'system' && (
                        <span className="ml-auto text-xs text-jstar-brass">✓</span>
                    )}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
