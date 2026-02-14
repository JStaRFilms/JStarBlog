import { ReactElement } from 'react'
import { render, RenderOptions } from '@testing-library/react'
import { vi } from 'vitest'

/**
 * Custom render function that includes providers
 */
export function renderWithProviders(
    ui: ReactElement,
    options?: Omit<RenderOptions, 'wrapper'>
) {
    return render(ui, { ...options })
}

/**
 * Creates a mock Prisma client for testing
 */
export function createMockPrisma() {
    return {
        post: {
            create: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
            findUnique: vi.fn(),
            findMany: vi.fn(),
            count: vi.fn(),
        },
        tag: {
            create: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
            findUnique: vi.fn(),
            findMany: vi.fn(),
        },
        category: {
            create: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
            findUnique: vi.fn(),
            findMany: vi.fn(),
        },
        postTag: {
            create: vi.fn(),
            deleteMany: vi.fn(),
        },
        postCategory: {
            create: vi.fn(),
            deleteMany: vi.fn(),
        },
        $transaction: vi.fn((promises) => Promise.all(promises)),
    }
}

/**
 * Mock post data factory
 */
export function createMockPost(overrides = {}) {
    return {
        id: 'test-post-id',
        title: 'Test Post',
        slug: 'test-post',
        content: { type: 'doc', content: [] },
        excerpt: 'Test excerpt',
        coverImage: null,
        seoTitle: null,
        seoDescription: null,
        status: 'DRAFT' as const,
        viewCount: 0,
        readingTime: 1,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
        publishedAt: null,
        tags: [],
        categories: [],
        ...overrides,
    }
}

/**
 * Mock tag data factory
 */
export function createMockTag(overrides = {}) {
    return {
        id: 'test-tag-id',
        name: 'Test Tag',
        slug: 'test-tag',
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
        ...overrides,
    }
}

/**
 * Mock category data factory
 */
export function createMockCategory(overrides = {}) {
    return {
        id: 'test-category-id',
        name: 'Test Category',
        slug: 'test-category',
        description: null,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
        ...overrides,
    }
}

/**
 * Wait for a condition to be true
 */
export async function waitFor(
    condition: () => boolean,
    timeout = 1000
): Promise<void> {
    const start = Date.now()
    while (!condition()) {
        if (Date.now() - start > timeout) {
            throw new Error('Condition not met within timeout')
        }
        await new Promise((resolve) => setTimeout(resolve, 50))
    }
}

// Re-export everything from testing library
export * from '@testing-library/react'
