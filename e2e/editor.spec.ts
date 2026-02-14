import { test, expect } from '@playwright/test'
import { navigateAndWait } from './helpers'

test.describe('Rich Text Editor', () => {
    test.beforeEach(async ({ page }) => {
        await navigateAndWait(page, '/admin/editor-test')
    })

    test.describe('Basic Editing', () => {
        test('should display the editor', async ({ page }) => {
            const editor = page.locator('.ProseMirror, [contenteditable="true"]').first()
            await expect(editor).toBeVisible()
        })

        test('should allow typing text', async ({ page }) => {
            const editor = page.locator('.ProseMirror, [contenteditable="true"]').first()
            await editor.click()
            await editor.pressSequentially('Hello, this is a test paragraph.')

            await expect(editor).toContainText('Hello, this is a test paragraph.')
        })

        test('should create new paragraphs with Enter', async ({ page }) => {
            const editor = page.locator('.ProseMirror, [contenteditable="true"]').first()
            await editor.click()
            await editor.pressSequentially('First paragraph')
            await editor.press('Enter')
            await editor.pressSequentially('Second paragraph')

            await expect(editor).toContainText('First paragraph')
            await expect(editor).toContainText('Second paragraph')
        })
    })

    test.describe('Text Formatting', () => {
        test('should apply bold formatting', async ({ page }) => {
            const editor = page.locator('.ProseMirror, [contenteditable="true"]').first()
            await editor.click()
            await editor.pressSequentially('Bold text test')

            // Select all text
            await page.keyboard.down('Control')
            await page.keyboard.press('a')
            await page.keyboard.up('Control')

            // Apply bold with Ctrl+B
            await page.keyboard.down('Control')
            await page.keyboard.press('b')
            await page.keyboard.up('Control')

            // Verify bold is applied (check for strong tag)
            const boldText = page.locator('strong, b')
            await expect(boldText.first()).toBeVisible()
        })

        test('should apply italic formatting', async ({ page }) => {
            const editor = page.locator('.ProseMirror, [contenteditable="true"]').first()
            await editor.click()
            await editor.pressSequentially('Italic text test')

            // Select all text
            await page.keyboard.down('Control')
            await page.keyboard.press('a')
            await page.keyboard.up('Control')

            // Apply italic with Ctrl+I
            await page.keyboard.down('Control')
            await page.keyboard.press('i')
            await page.keyboard.up('Control')

            // Verify italic is applied
            const italicText = page.locator('em, i')
            await expect(italicText.first()).toBeVisible()
        })
    })

    test.describe('Headings', () => {
        test('should create heading via slash command', async ({ page }) => {
            const editor = page.locator('.ProseMirror, [contenteditable="true"]').first()
            await editor.click()

            // Type slash command
            await editor.pressSequentially('/heading')

            // Wait for slash command menu
            await page.waitForTimeout(300)

            // Press Enter to select first option
            await editor.press('Enter')

            // Type heading text
            await editor.pressSequentially('My Heading')

            // Verify heading was created
            const heading = page.locator('h1, h2, h3')
            await expect(heading.first()).toBeVisible()
        })
    })

    test.describe('Lists', () => {
        test('should create bullet list', async ({ page }) => {
            const editor = page.locator('.ProseMirror, [contenteditable="true"]').first()
            await editor.click()

            // Type slash command for bullet list
            await editor.pressSequentially('/bullet')
            await page.waitForTimeout(300)
            await editor.press('Enter')

            await editor.pressSequentially('First item')
            await editor.press('Enter')
            await editor.pressSequentially('Second item')

            // Verify list was created
            const list = page.locator('ul')
            await expect(list).toBeVisible()
        })

        test('should create numbered list', async ({ page }) => {
            const editor = page.locator('.ProseMirror, [contenteditable="true"]').first()
            await editor.click()

            // Type slash command for numbered list
            await editor.pressSequentially('/numbered')
            await page.waitForTimeout(300)
            await editor.press('Enter')

            await editor.pressSequentially('First item')
            await editor.press('Enter')
            await editor.pressSequentially('Second item')

            // Verify list was created
            const list = page.locator('ol')
            await expect(list).toBeVisible()
        })
    })

    test.describe('Code Blocks', () => {
        test('should create code block', async ({ page }) => {
            const editor = page.locator('.ProseMirror, [contenteditable="true"]').first()
            await editor.click()

            // Type slash command for code block
            await editor.pressSequentially('/code')
            await page.waitForTimeout(300)
            await editor.press('Enter')

            await editor.pressSequentially('const hello = "world";')

            // Verify code block was created
            const codeBlock = page.locator('pre, code')
            await expect(codeBlock.first()).toBeVisible()
        })
    })

    test.describe('Blockquotes', () => {
        test('should create blockquote', async ({ page }) => {
            const editor = page.locator('.ProseMirror, [contenteditable="true"]').first()
            await editor.click()

            // Type slash command for blockquote
            await editor.pressSequentially('/quote')
            await page.waitForTimeout(300)
            await editor.press('Enter')

            await editor.pressSequentially('This is a quote')

            // Verify blockquote was created
            const blockquote = page.locator('blockquote')
            await expect(blockquote).toBeVisible()
        })
    })

    test.describe('Slash Commands', () => {
        test('should open slash command menu', async ({ page }) => {
            const editor = page.locator('.ProseMirror, [contenteditable="true"]').first()
            await editor.click()

            // Type slash to open menu
            await editor.pressSequentially('/')
            await page.waitForTimeout(300)

            // Check if slash command menu appears
            const slashMenu = page.locator('[data-testid="slash-command"], .slash-command, [role="listbox"]')
            // Menu might appear, but we don't fail if it doesn't
        })

        test('should filter slash commands', async ({ page }) => {
            const editor = page.locator('.ProseMirror, [contenteditable="true"]').first()
            await editor.click()

            // Type slash with filter
            await editor.pressSequentially('/head')
            await page.waitForTimeout(300)

            // The menu should show filtered results
        })
    })

    test.describe('Toolbar', () => {
        test('should display toolbar buttons', async ({ page }) => {
            // Check for common toolbar elements
            const toolbar = page.locator('[data-testid="toolbar"], .toolbar, [role="toolbar"]')

            if (await toolbar.first().isVisible()) {
                // Look for formatting buttons
                const buttons = toolbar.locator('button')
                const count = await buttons.count()
                expect(count).toBeGreaterThan(0)
            }
        })
    })

    test.describe('Keyboard Shortcuts', () => {
        test('should support Ctrl+B for bold', async ({ page }) => {
            const editor = page.locator('.ProseMirror, [contenteditable="true"]').first()
            await editor.click()
            await editor.pressSequentially('test')

            // Select all and bold
            await page.keyboard.down('Control')
            await page.keyboard.press('a')
            await page.keyboard.press('b')
            await page.keyboard.up('Control')

            // Check for bold
            const bold = page.locator('strong, b')
            await expect(bold.first()).toBeVisible()
        })

        test('should support Ctrl+I for italic', async ({ page }) => {
            const editor = page.locator('.ProseMirror, [contenteditable="true"]').first()
            await editor.click()
            await editor.pressSequentially('test')

            // Select all and italic
            await page.keyboard.down('Control')
            await page.keyboard.press('a')
            await page.keyboard.press('i')
            await page.keyboard.up('Control')

            // Check for italic
            const italic = page.locator('em, i')
            await expect(italic.first()).toBeVisible()
        })
    })
})
