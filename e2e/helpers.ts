import { Page, expect } from '@playwright/test'

/**
 * Helper to wait for page to be ready
 */
export async function waitForPageReady(page: Page): Promise<void> {
    await page.waitForLoadState('networkidle')
}

/**
 * Helper to navigate and wait for page
 */
export async function navigateAndWait(page: Page, url: string): Promise<void> {
    await page.goto(url)
    await waitForPageReady(page)
}

/**
 * Helper to check if element is visible
 */
export async function isElementVisible(
    page: Page,
    selector: string
): Promise<boolean> {
    const element = page.locator(selector)
    return element.isVisible()
}

/**
 * Helper to fill form field
 */
export async function fillField(
    page: Page,
    selector: string,
    value: string
): Promise<void> {
    await page.locator(selector).fill(value)
}

/**
 * Helper to click and wait
 */
export async function clickAndWait(
    page: Page,
    selector: string
): Promise<void> {
    await page.locator(selector).click()
    await page.waitForLoadState('networkidle')
}

/**
 * Helper to get toast message
 */
export async function getToastMessage(page: Page): Promise<string | null> {
    const toast = page.locator('[data-sonner-toast]')
    if (await toast.isVisible()) {
        return toast.textContent()
    }
    return null
}

/**
 * Helper to wait for toast to appear
 */
export async function waitForToast(page: Page): Promise<void> {
    await page.waitForSelector('[data-sonner-toast]', { timeout: 5000 })
}

/**
 * Helper to toggle dark mode
 */
export async function toggleDarkMode(page: Page): Promise<void> {
    await page.locator('[data-testid="theme-toggle"]').click()
}

/**
 * Helper to check if dark mode is active
 */
export async function isDarkMode(page: Page): Promise<boolean> {
    const htmlClass = await page.locator('html').getAttribute('class')
    return htmlClass?.includes('dark') ?? false
}

/**
 * Helper to generate random string
 */
export function randomString(length = 8): string {
    return Math.random().toString(36).substring(2, length + 2)
}

/**
 * Helper to generate unique test data
 */
export function generateTestData() {
    const id = randomString()
    return {
        title: `Test Post ${id}`,
        slug: `test-post-${id}`,
        excerpt: `Test excerpt for post ${id}`,
        tagName: `Tag ${id}`,
        tagSlug: `tag-${id}`,
        categoryName: `Category ${id}`,
        categorySlug: `category-${id}`,
    }
}

/**
 * Helper to assert page URL
 */
export async function assertUrl(page: Page, expectedPath: string): Promise<void> {
    expect(page.url()).toContain(expectedPath)
}

/**
 * Helper to wait for navigation
 */
export async function waitForNavigation(
    page: Page,
    expectedPath: string
): Promise<void> {
    await page.waitForURL(`**${expectedPath}**`)
}
