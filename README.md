# J-Star Blog

A modern, full-featured blog platform built with Next.js 15, featuring a rich text editor, AI-powered content assistance, and a beautiful dark/light theme.

## Features

### Core Features
- **Rich Text Editor** - TipTap-powered editor with:
  - Slash commands for quick formatting
  - Code blocks with syntax highlighting (Shiki)
  - Image uploads and embeds
  - YouTube, Twitter, and CodePen embeds
  - Tables, task lists, and more
- **Post Management** - Full CRUD operations for blog posts with draft/published status
- **Categories & Tags** - Organize content with hierarchical categories and tags
- **Search & Filter** - Full-text search and filtering by status, category, and tags
- **SEO Optimized** - Meta tags, Open Graph, sitemap, and RSS feed

### AI Features
- **AI-Generated Excerpts** - Automatically generate post excerpts
- **AI-Generated SEO** - Generate SEO titles and descriptions
- **Keyboard Shortcuts** - Quick actions for power users

### Public Blog
- **Responsive Design** - Mobile-first, works on all devices
- **Dark/Light Theme** - System preference detection with manual toggle
- **Reading Time** - Estimated reading time for each post
- **View Count** - Track post popularity
- **Table of Contents** - Auto-generated from headings
- **Related Posts** - Based on shared tags and categories

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Database**: [PostgreSQL](https://www.postgresql.org/) with [Prisma ORM](https://www.prisma.io/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Rich Text Editor**: [TipTap](https://tiptap.dev/)
- **Syntax Highlighting**: [Shiki](https://shiki.style/)
- **AI**: [Google Generative AI](https://ai.google.dev/)
- **Testing**: [Vitest](https://vitest.dev/) + [Playwright](https://playwright.dev/)
- **Package Manager**: [pnpm](https://pnpm.io/)

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm 8+
- PostgreSQL 14+
- Google AI API key (optional, for AI features)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd JStarBlog
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your values:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/jstarblog"
   GOOGLE_AI_API_KEY="your-api-key"  # Optional
   ```

4. **Set up the database**
   ```bash
   pnpm db:push    # Push schema to database
   pnpm db:seed    # Seed with sample data (optional)
   ```

5. **Start the development server**
   ```bash
   pnpm dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── prisma/
│   ├── schema.prisma      # Database schema
│   ├── seed.ts            # Seed data
│   └── migrations/        # Database migrations
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── (public)/      # Public-facing pages
│   │   ├── admin/         # Admin dashboard
│   │   └── api/           # API routes
│   ├── components/        # React components
│   │   ├── ui/            # shadcn/ui components
│   │   └── layout/        # Layout components
│   ├── features/          # Feature-based modules
│   │   ├── ai/            # AI integration
│   │   ├── categories/    # Category management
│   │   ├── editor/        # Rich text editor
│   │   ├── posts/         # Post management
│   │   ├── search/        # Search functionality
│   │   └── tags/          # Tag management
│   ├── lib/               # Utilities and configs
│   │   ├── prisma.ts      # Database client
│   │   ├── utils.ts       # Helper functions
│   │   └── validations/   # Zod schemas
│   └── test/              # Test utilities
├── e2e/                   # Playwright E2E tests
└── docs/                  # Documentation
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm test` | Run unit tests |
| `pnpm test:e2e` | Run E2E tests |
| `pnpm db:push` | Push schema changes to database |
| `pnpm db:studio` | Open Prisma Studio |
| `pnpm db:seed` | Seed database with sample data |

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `GOOGLE_AI_API_KEY` | Google AI API key for AI features | No |

## Testing

### Unit Tests
```bash
pnpm test              # Run all tests
pnpm test -- --watch   # Watch mode
pnpm test -- --coverage # With coverage
```

### E2E Tests
```bash
pnpm test:e2e          # Run E2E tests
pnpm test:e2e -- --ui  # Run with Playwright UI
```

## API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/feed` | GET | RSS feed |
| `/api/upload` | POST | Image upload |
| `/api/posts/[id]/views` | POST | Increment view count |

## Keyboard Shortcuts

### Editor
- `Ctrl/Cmd + B` - Bold
- `Ctrl/Cmd + I` - Italic
- `Ctrl/Cmd + K` - Add link
- `Ctrl/Cmd + Shift + E` - Generate excerpt with AI
- `Ctrl/Cmd + Shift + S` - Generate SEO with AI
- `/` - Open slash command menu

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful components
- [TipTap](https://tiptap.dev/) for the amazing editor
- [Vercel](https://vercel.com/) for hosting inspiration
