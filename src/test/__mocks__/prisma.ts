import { vi } from 'vitest'

/**
 * Mock Prisma client for unit tests
 * This mock is used to isolate service layer tests from the database
 */
export const mockPrisma = {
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
        findMany: vi.fn(),
    },
    postCategory: {
        create: vi.fn(),
        deleteMany: vi.fn(),
        findMany: vi.fn(),
    },
    $transaction: vi.fn(<T>(promises: T[]): Promise<T[]> => Promise.all(promises)),
}

/**
 * Reset all mock functions between tests
 */
export function resetMocks() {
    Object.values(mockPrisma.post).forEach((fn) => fn.mockClear())
    Object.values(mockPrisma.tag).forEach((fn) => fn.mockClear())
    Object.values(mockPrisma.category).forEach((fn) => fn.mockClear())
    Object.values(mockPrisma.postTag).forEach((fn) => fn.mockClear())
    Object.values(mockPrisma.postCategory).forEach((fn) => fn.mockClear())
    mockPrisma.$transaction.mockClear()
}

/**
 * Mock the Prisma module
 */
vi.mock('@/lib/prisma', () => ({
    db: mockPrisma,
}))
