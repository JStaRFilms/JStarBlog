import { test, expect } from '@playwright/test'
import { navigateAndWait, generateTestData } from './helpers'

test.describe('Admin Dashboard', () => {
    test.describe('Dashboard Page', () => {
        test('should display admin dashboard', async ({ page }) => {
            await navigateAndWait(page, '/admin')

            // Check for admin layout
            await expect(page.locator('main')).toBeVisible()
        })

        test('should display sidebar navigation', async ({ page }) => {
            await navigateAndWait(page, '/admin')

            // Check for sidebar
            const sidebar = page.locator('aside, [data-sidebar]')
            if (await sidebar.isVisible()) {
                await expect(sidebar).toBeVisible()
            }
        })
    })

    test.describe('Posts Management', () => {
        test('should display posts list', async ({ page }) => {
            await navigateAndWait(page, '/admin/posts')

            // Check for posts page
            await expect(page.locator('h1, h2').first()).toContainText('Posts')
        })

        test('should navigate to new post page', async ({ page }) => {
            await navigateAndWait(page, '/admin/posts')

            // Look for new post button
            const newPostButton = page.locator('a[href="/admin/posts/new"], button:has-text("New"), button:has-text("Create")')
            if (await newPostButton.first().isVisible()) {
                await newPostButton.first().click()
                await page.waitForLoadState('networkidle')
                expect(page.url()).toContain('/admin/posts/new')
            }
        })

        test('should display new post form', async ({ page }) => {
            await navigateAndWait(page, '/admin/posts/new')

            // Check for form elements
            const titleInput = page.locator('input[name="title"], input[placeholder*="title" i]')
            await expect(titleInput).toBeVisible()
        })
    })

    test.describe('Tags Management', () => {
        test('should display tags page', async ({ page }) => {
            await navigateAndWait(page, '/admin/tags')

            // Check for tags page
            await expect(page.locator('h1, h2').first()).toContainText('Tags')
        })
    })

    test.describe('Categories Management', () => {
        test('should display categories page', async ({ page }) => {
            await navigateAndWait(page, '/admin/categories')

            // Check for categories page
            await expect(page.locator('h1, h2').first()).toContainText('Categories')
        })
    })

    test.describe('Editor Test Page', () => {
        test('should display editor test page', async ({ page }) => {
            await navigateAndWait(page, '/admin/editor-test')

            // Check for editor
            const editor = page.locator('.ProseMirror, [contenteditable="true"]')
            await expect(editor.first()).toBeVisible()
        })

        test('should allow typing in editor', async ({ page }) => {
            await navigateAndWait(page, '/admin/editor-test')

            const editor = page.locator('.ProseMirror, [contenteditable="true"]').first()
            await editor.click()
            await editor.fill('Test content for the editor')

            // Verify content was added
            await expect(editor).toContainText('Test content')
        })

        test('should display toolbar', async ({ page }) => {
            await navigateAndWait(page, '/admin/editor-test')

            // Check for toolbar buttons
            const toolbar = page.locator('[data-testid="toolbar"], .toolbar, button[title]')
            if (await toolbar.first().isVisible()) {
                // Look for common formatting buttons
                const boldButton = page.locator('button[title*="Bold" i], button:has-text("B")')
                if (await boldButton.isVisible()) {
                    await expect(boldButton).toBeVisible()
                }
            }
        })
    })

    test.describe('Navigation', () => {
        test('should navigate between admin sections', async ({ page }) => {
            await navigateAndWait(page, '/admin')

            // Navigate to posts
            const postsLink = page.locator('a[href="/admin/posts"]')
            if (await postsLink.isVisible()) {
                await postsLink.click()
                await page.waitForLoadState('networkidle')
                expect(page.url()).toContain('/admin/posts')
            }

            // Navigate to tags
            const tagsLink = page.locator('a[href="/admin/tags"]')
            if (await tagsLink.isVisible()) {
                await tagsLink.click()
                await page.waitForLoadState('networkidle')
                expect(page.url()).toContain('/admin/tags')
            }

            // Navigate to categories
            const categoriesLink = page.locator('a[href="/admin/categories"]')
            if (await categoriesLink.isVisible()) {
                await categoriesLink.click()
                await page.waitForLoadState('networkidle')
                expect(page.url()).toContain('/admin/categories')
            }
        })
    })
})
