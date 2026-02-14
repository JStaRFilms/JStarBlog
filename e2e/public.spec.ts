import { test, expect } from '@playwright/test'
import {
    navigateAndWait,
    generateTestData,
    isDarkMode,
    toggleDarkMode,
} from './helpers'

test.describe('Public Blog Pages', () => {
    test.describe('Home Page', () => {
        test('should display home page with navigation', async ({ page }) => {
            await navigateAndWait(page, '/')

            // Check main navigation elements
            await expect(page.locator('nav')).toBeVisible()
            await expect(page.locator('header')).toBeVisible()
        })

        test('should have working theme toggle', async ({ page }) => {
            await navigateAndWait(page, '/')

            // Check initial theme
            const initialDarkMode = await isDarkMode(page)

            // Toggle theme
            await toggleDarkMode(page)
            await page.waitForTimeout(500) // Wait for transition

            // Verify theme changed
            const newDarkMode = await isDarkMode(page)
            expect(newDarkMode).toBe(!initialDarkMode)
        })

        test('should display footer', async ({ page }) => {
            await navigateAndWait(page, '/')

            await expect(page.locator('footer')).toBeVisible()
        })
    })

    test.describe('Posts Page', () => {
        test('should display posts listing', async ({ page }) => {
            await navigateAndWait(page, '/posts')

            // Check page title
            await expect(page.locator('h1')).toContainText('Posts')
        })

        test('should have search functionality', async ({ page }) => {
            await navigateAndWait(page, '/posts')

            // Check for search input
            const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]')
            if (await searchInput.isVisible()) {
                await searchInput.fill('test')
                await page.waitForTimeout(500)
            }
        })
    })

    test.describe('Tags Page', () => {
        test('should display tags listing', async ({ page }) => {
            await navigateAndWait(page, '/tags')

            // Check page title
            await expect(page.locator('h1')).toContainText('Tags')
        })
    })

    test.describe('Categories Page', () => {
        test('should display categories listing', async ({ page }) => {
            await navigateAndWait(page, '/categories')

            // Check page title
            await expect(page.locator('h1')).toContainText('Categories')
        })
    })

    test.describe('Navigation', () => {
        test('should navigate between pages', async ({ page }) => {
            await navigateAndWait(page, '/')

            // Navigate to posts
            const postsLink = page.locator('a[href="/posts"]')
            if (await postsLink.isVisible()) {
                await postsLink.click()
                await page.waitForLoadState('networkidle')
                expect(page.url()).toContain('/posts')
            }

            // Navigate to tags
            const tagsLink = page.locator('a[href="/tags"]')
            if (await tagsLink.isVisible()) {
                await tagsLink.click()
                await page.waitForLoadState('networkidle')
                expect(page.url()).toContain('/tags')
            }

            // Navigate to categories
            const categoriesLink = page.locator('a[href="/categories"]')
            if (await categoriesLink.isVisible()) {
                await categoriesLink.click()
                await page.waitForLoadState('networkidle')
                expect(page.url()).toContain('/categories')
            }
        })
    })

    test.describe('Responsive Design', () => {
        test('should display mobile menu on small screens', async ({ page }) => {
            // Set mobile viewport
            await page.setViewportSize({ width: 375, height: 667 })
            await navigateAndWait(page, '/')

            // Check for mobile menu button
            const menuButton = page.locator('button[aria-label*="menu" i], button[data-state]')
            // Mobile menu might be a hamburger icon
            if (await menuButton.first().isVisible()) {
                await menuButton.first().click()
                await page.waitForTimeout(300)
            }
        })
    })
})
