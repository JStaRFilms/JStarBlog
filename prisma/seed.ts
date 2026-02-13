import { PrismaClient, PostStatus } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    // Create tags
    const tagNextJs = await prisma.tag.upsert({
        where: { slug: 'nextjs' },
        update: {},
        create: {
            name: 'Next.js',
            slug: 'nextjs',
        },
    })

    const tagReact = await prisma.tag.upsert({
        where: { slug: 'react' },
        update: {},
        create: {
            name: 'React',
            slug: 'react',
        },
    })

    const tagTypeScript = await prisma.tag.upsert({
        where: { slug: 'typescript' },
        update: {},
        create: {
            name: 'TypeScript',
            slug: 'typescript',
        },
    })

    const tagTailwind = await prisma.tag.upsert({
        where: { slug: 'tailwind' },
        update: {},
        create: {
            name: 'Tailwind',
            slug: 'tailwind',
        },
    })

    const tagPrisma = await prisma.tag.upsert({
        where: { slug: 'prisma' },
        update: {},
        create: {
            name: 'Prisma',
            slug: 'prisma',
        },
    })

    const tagWebDev = await prisma.tag.upsert({
        where: { slug: 'web-dev' },
        update: {},
        create: {
            name: 'Web Dev',
            slug: 'web-dev',
        },
    })

    const tagTutorial = await prisma.tag.upsert({
        where: { slug: 'tutorial' },
        update: {},
        create: {
            name: 'Tutorial',
            slug: 'tutorial',
        },
    })

    // Create categories
    const categoryTutorials = await prisma.category.upsert({
        where: { slug: 'tutorials' },
        update: {},
        create: {
            name: 'Tutorials',
            slug: 'tutorials',
            description: 'Step-by-step guides and tutorials',
        },
    })

    const categoryOpinions = await prisma.category.upsert({
        where: { slug: 'opinions' },
        update: {},
        create: {
            name: 'Opinions',
            slug: 'opinions',
            description: 'Thoughts and opinions on software development',
        },
    })

    const categoryTechDeepDives = await prisma.category.upsert({
        where: { slug: 'tech-deep-dives' },
        update: {},
        create: {
            name: 'Tech Deep Dives',
            slug: 'tech-deep-dives',
            description: 'In-depth technical explorations',
        },
    })

    // Create posts
    const post1 = await prisma.post.upsert({
        where: { slug: 'getting-started-with-nextjs-15' },
        update: {},
        create: {
            title: 'Getting Started with Next.js 15',
            slug: 'getting-started-with-nextjs-15',
            content: {
                type: 'doc',
                content: [
                    {
                        type: 'paragraph',
                        content: [
                            {
                                type: 'text',
                                text: 'Next.js 15 brings exciting new features including Turbopack, improved Server Components, and enhanced developer experience. In this tutorial, we will explore how to get started with the latest version.',
                            },
                        ],
                    },
                    {
                        type: 'heading',
                        attrs: { level: 2 },
                        content: [{ type: 'text', text: 'Installation' }],
                    },
                    {
                        type: 'paragraph',
                        content: [
                            {
                                type: 'text',
                                text: 'Getting started is easy. Simply run the create-next-app command and you are ready to go!',
                            },
                        ],
                    },
                    {
                        type: 'codeBlock',
                        attrs: { language: 'bash' },
                        content: [{ type: 'text', text: 'npx create-next-app@latest my-app' }],
                    },
                ],
            },
            excerpt: 'Learn how to build modern web applications with Next.js 15, featuring Turbopack and improved Server Components.',
            status: PostStatus.PUBLISHED,
            publishedAt: new Date('2026-02-10T10:00:00Z'),
            readingTime: 5,
            viewCount: 142,
        },
    })

    await prisma.postTag.createMany({
        data: [
            { postId: post1.id, tagId: tagNextJs.id },
            { postId: post1.id, tagId: tagReact.id },
            { postId: post1.id, tagId: tagTutorial.id },
        ],
        skipDuplicates: true,
    })

    await prisma.postCategory.createMany({
        data: [
            { postId: post1.id, categoryId: categoryTutorials.id },
        ],
        skipDuplicates: true,
    })

    const post2 = await prisma.post.upsert({
        where: { slug: 'understanding-server-components' },
        update: {},
        create: {
            title: 'Understanding Server Components',
            slug: 'understanding-server-components',
            content: {
                type: 'doc',
                content: [
                    {
                        type: 'paragraph',
                        content: [
                            {
                                type: 'text',
                                text: 'Server Components represent a paradigm shift in how we build React applications. They allow us to render components on the server, reducing the JavaScript sent to the client.',
                            },
                        ],
                    },
                    {
                        type: 'heading',
                        attrs: { level: 2 },
                        content: [{ type: 'text', text: 'Benefits' }],
                    },
                    {
                        type: 'bulletList',
                        content: [
                            { type: 'listItem', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Reduced bundle size' }] }] },
                            { type: 'listItem', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Direct database access' }] }] },
                            { type: 'listItem', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Improved SEO' }] }] },
                        ],
                    },
                ],
            },
            excerpt: 'Deep dive into React Server Components and how they change the way we build web applications.',
            status: PostStatus.PUBLISHED,
            publishedAt: new Date('2026-02-08T14:30:00Z'),
            readingTime: 8,
            viewCount: 89,
        },
    })

    await prisma.postTag.createMany({
        data: [
            { postId: post2.id, tagId: tagReact.id },
            { postId: post2.id, tagId: tagNextJs.id },
        ],
        skipDuplicates: true,
    })

    await prisma.postCategory.createMany({
        data: [
            { postId: post2.id, categoryId: categoryTechDeepDives.id },
        ],
        skipDuplicates: true,
    })

    const post3 = await prisma.post.upsert({
        where: { slug: 'the-art-of-clean-code' },
        update: {},
        create: {
            title: 'The Art of Clean Code',
            slug: 'the-art-of-clean-code',
            content: {
                type: 'doc',
                content: [
                    {
                        type: 'paragraph',
                        content: [
                            {
                                type: 'text',
                                text: 'Writing clean code is more than just following style guides. It is about creating software that is maintainable, readable, and elegant.',
                            },
                        ],
                    },
                    {
                        type: 'heading',
                        attrs: { level: 2 },
                        content: [{ type: 'text', text: 'Key Principles' }],
                    },
                    {
                        type: 'paragraph',
                        content: [
                            {
                                type: 'text',
                                text: 'Clean code follows several key principles: meaningful names, small functions, and clear intent. Let us explore each of these in detail.',
                            },
                        ],
                    },
                ],
            },
            excerpt: 'Explore the principles and practices that make code maintainable, readable, and elegant.',
            status: PostStatus.PUBLISHED,
            publishedAt: new Date('2026-02-05T09:15:00Z'),
            readingTime: 6,
            viewCount: 234,
        },
    })

    await prisma.postTag.createMany({
        data: [
            { postId: post3.id, tagId: tagWebDev.id },
            { postId: post3.id, tagId: tagTypeScript.id },
        ],
        skipDuplicates: true,
    })

    await prisma.postCategory.createMany({
        data: [
            { postId: post3.id, categoryId: categoryOpinions.id },
        ],
        skipDuplicates: true,
    })

    const post4 = await prisma.post.upsert({
        where: { slug: 'advanced-typescript-patterns' },
        update: {},
        create: {
            title: 'Draft: Advanced TypeScript Patterns',
            slug: 'advanced-typescript-patterns',
            content: {
                type: 'doc',
                content: [
                    {
                        type: 'paragraph',
                        content: [
                            {
                                type: 'text',
                                text: 'TypeScript offers powerful type system features that can help you write safer and more expressive code. This article explores advanced patterns.',
                            },
                        ],
                    },
                ],
            },
            excerpt: 'Explore advanced TypeScript patterns including conditional types, mapped types, and template literal types.',
            status: PostStatus.DRAFT,
            readingTime: 10,
            viewCount: 0,
        },
    })

    await prisma.postTag.createMany({
        data: [
            { postId: post4.id, tagId: tagTypeScript.id },
        ],
        skipDuplicates: true,
    })

    await prisma.postCategory.createMany({
        data: [
            { postId: post4.id, categoryId: categoryTechDeepDives.id },
        ],
        skipDuplicates: true,
    })

    console.log('Seed data created successfully!')
    console.log('Tags:', [tagNextJs, tagReact, tagTypeScript, tagTailwind, tagPrisma, tagWebDev, tagTutorial].map(t => t.name).join(', '))
    console.log('Categories:', [categoryTutorials, categoryOpinions, categoryTechDeepDives].map(c => c.name).join(', '))
    console.log('Posts: 4 created (3 published, 1 draft)')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
