import { describe, it, expect } from 'vitest'
import {
    cn,
    generateSlug,
    calculateReadingTime,
    formatDate,
    truncate,
} from '@/lib/utils'

describe('cn (className merger)', () => {
    it('merges class names', () => {
        expect(cn('foo', 'bar')).toBe('foo bar')
    })

    it('handles conditional classes', () => {
        expect(cn('base', true && 'included', false && 'excluded')).toBe(
            'base included'
        )
    })

    it('merges tailwind classes correctly', () => {
        expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4')
    })

    it('handles undefined and null values', () => {
        expect(cn('base', undefined, null, 'end')).toBe('base end')
    })
})

describe('generateSlug', () => {
    it('converts text to lowercase', () => {
        expect(generateSlug('Hello World')).toBe('hello-world')
    })

    it('removes special characters', () => {
        expect(generateSlug('Hello! @World# $Test%')).toBe('hello-world-test')
    })

    it('replaces spaces with hyphens', () => {
        expect(generateSlug('hello world test')).toBe('hello-world-test')
    })

    it('replaces underscores with hyphens', () => {
        expect(generateSlug('hello_world_test')).toBe('hello-world-test')
    })

    it('removes leading and trailing hyphens', () => {
        expect(generateSlug('---hello world---')).toBe('hello-world')
    })

    it('handles multiple consecutive spaces', () => {
        expect(generateSlug('hello    world')).toBe('hello-world')
    })

    it('handles empty string', () => {
        expect(generateSlug('')).toBe('')
    })

    it('handles string with only special characters', () => {
        expect(generateSlug('!@#$%')).toBe('')
    })

    it('preserves numbers', () => {
        expect(generateSlug('Post 123 Title')).toBe('post-123-title')
    })

    it('handles already valid slug', () => {
        expect(generateSlug('already-valid-slug')).toBe('already-valid-slug')
    })
})

describe('calculateReadingTime', () => {
    it('returns minimum 1 minute for empty content', () => {
        expect(calculateReadingTime('')).toBe(1)
    })

    it('calculates reading time for short text', () => {
        // 50 words at 200 wpm = 0.25 minutes, rounded up to 1
        const text = Array(50).fill('word').join(' ')
        expect(calculateReadingTime(text)).toBe(1)
    })

    it('calculates reading time for longer text', () => {
        // 400 words at 200 wpm = 2 minutes
        const text = Array(400).fill('word').join(' ')
        expect(calculateReadingTime(text)).toBe(2)
    })

    it('handles TipTap JSON content', () => {
        const tipTapContent = {
            type: 'doc',
            content: [
                {
                    type: 'paragraph',
                    content: [
                        { type: 'text', text: 'Hello world this is a test' },
                    ],
                },
            ],
        }
        expect(calculateReadingTime(tipTapContent)).toBe(1)
    })

    it('handles nested TipTap content', () => {
        const tipTapContent = {
            type: 'doc',
            content: [
                {
                    type: 'paragraph',
                    content: [
                        { type: 'text', text: 'First paragraph with words' },
                    ],
                },
                {
                    type: 'paragraph',
                    content: [
                        { type: 'text', text: 'Second paragraph more words' },
                    ],
                },
            ],
        }
        expect(calculateReadingTime(tipTapContent)).toBe(1)
    })

    it('handles null content gracefully', () => {
        expect(calculateReadingTime({})).toBe(1)
    })
})

describe('formatDate', () => {
    it('formats a Date object', () => {
        const date = new Date('2024-01-15')
        expect(formatDate(date)).toBe('January 15, 2024')
    })

    it('formats a date string', () => {
        expect(formatDate('2024-06-20')).toBe('June 20, 2024')
    })

    it('handles different months', () => {
        expect(formatDate('2024-12-25')).toBe('December 25, 2024')
    })
})

describe('truncate', () => {
    it('returns original text if shorter than length', () => {
        expect(truncate('short', 10)).toBe('short')
    })

    it('truncates text and adds ellipsis', () => {
        // 'this is a long text'.slice(0, 10) = 'this is a ', trim() = 'this is a', + '...' = 'this is a...'
        expect(truncate('this is a long text', 10)).toBe('this is a...')
    })

    it('handles exact length', () => {
        expect(truncate('exactly10', 9)).toBe('exactly10')
    })

    it('handles empty string', () => {
        expect(truncate('', 10)).toBe('')
    })

    it('trims whitespace before adding ellipsis', () => {
        // 'hello world test'.slice(0, 7) = 'hello w', trim() = 'hello w', + '...' = 'hello w...'
        expect(truncate('hello world test', 7)).toBe('hello w...')
    })
})
