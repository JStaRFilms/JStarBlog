# Full-Stack Application Challenge: Notion-Style Blog Platform

## Overview

You are tasked with building a **Notion-style blog platform** from scratch. This is a full-stack application with a rich text editor, database persistence, and both admin and public-facing views.

## Project Requirements

### Core Features (Must Have)

**Admin Interface:**
- Rich text editor with block-based editing
- Create, edit, and delete blog posts
- Draft and publish workflow
- Tag/category management
- Image upload support
- SEO metadata (title, description, slug)
- Real-time preview as you write
- Responsive design
- Dark/light mode toggle

**Public Blog View:**
- Clean, readable blog listing page
- Individual post pages with proper formatting
- Filter by tags/categories
- Search functionality
- Responsive design
- Dark/light mode toggle
- SEO-friendly URLs

**Database & Backend:**
- SQLite database with Prisma ORM (we will be using NEON for production database)
- Proper schema design (posts, tags, categories, etc.)
- Database migrations
- RESTful API or tRPC endpoints
- Error handling and validation
- Proper relationship management

### Technical Stack Requirements

**Required:**
- **Database:** SQLite
- **ORM:** Prisma (5+ don't bother goimg to high esspecially ig you don't know that version very well)
- **Package Manager:** pnpm
- **Frontend Design Skill:** You MUST use the Frontend Design skill
- **Additional Skills:** Use ANY other skills available to you that would help (planning skills, coding skills, debugging skills, etc.)

**Your Choice:**
- Frontend framework (React, Next.js, SvelteKit, Solid, etc.)
- Rich text editor library (TipTap, Slate, Quill, or build your own) (TBH we can use anything as far as it supports markdown too)
- Styling approach (Tailwind, CSS-in-JS, vanilla CSS, etc.)
- Backend framework (Express, Fastify, Next.js API routes, etc.)

### Quality Requirements

**CRITICAL - Your app MUST:**
- ✅ Run without errors
- ✅ Have working database migrations
- ✅ Handle edge cases gracefully
- ✅ Include proper error messages
- ✅ Be fully functional (all features work end-to-end)
- ✅ Include comprehensive testing (write tests and run them to verify everything works)
- ✅ Have clean, organized code structure
- ✅ Be properly documented

**Testing is REQUIRED:**
- Write and run tests for critical functionality
- Verify CRUD operations work
- Test the rich text editor functionality
- Ensure public and admin views render correctly
- Fix any bugs found during testing before submission

### Nice-to-Have Features (Bonus Points)

Choose any of these to implement if you have time:
- Markdown import/export
- Code syntax highlighting
- Table of contents auto-generation
- Embeds (YouTube, Twitter, CodePen, etc.)
- Blog analytics/view counts
- RSS feed
- Social sharing buttons
- Reading time estimation
- Related posts suggestions
- Keyboard shortcuts (Notion-style)

## Planning & Execution Strategy

**BEFORE you start coding:**

1. **Plan your architecture** - Think about:
   - What skills will help you most?
   - Database schema design
   - Folder structure
   - Component hierarchy
   - API endpoints needed
   - State management approach

2. **Use available skills strategically:**
   - Use planning/architecture skills to design your system
   - Use the Frontend Design skill for UI/UX
   - Use debugging skills when things break
   - Use any other relevant skills available to you

3. **Build incrementally:**
   - Start with database schema and migrations
   - Build basic CRUD API
   - Create simple admin interface
   - Add rich text editor
   - Build public view
   - Add advanced features
   - Test everything thoroughly

4. **Test as you go:**
   - Write tests for new features
   - Run tests frequently
   - Fix bugs immediately

## Deliverables

### 1. Complete Codebase
- Well-organized folder structure
- Clean, readable code
- Proper separation of concerns
- Environment configuration examples

### 2. Database
- Prisma schema file
- Migration files
- Seed data (optional but nice)

### 3. Documentation (README.md)
Must include:
- Project description
- Features list
- Tech stack used
- Setup instructions (step-by-step)
- How to run migrations
- How to run the app
- How to run tests
- Environment variables needed
- Any known limitations

### 4. Test Suite
- Test files covering critical functionality
- Instructions on how to run tests
- All tests must pass

### 5. Working Application
- Should run locally without errors
- Admin interface accessible at a specific route
- Public blog view as the main interface
- All features functional

## Evaluation Criteria

You will be evaluated on:

1. **Functionality (40%)**
   - Does everything work?
   - Are all core features implemented?
   - No errors or bugs?

2. **Code Quality (25%)**
   - Clean, readable code
   - Good architecture
   - Proper error handling
   - Test coverage

3. **Design & UX (20%)**
   - Intuitive admin interface
   - Beautiful public blog view
   - Responsive design
   - Good editor experience

4. **Documentation (15%)**
   - Clear README
   - Easy setup process
   - Well-commented code where needed

## Important Notes

- **No authentication required** - Focus on the core blog functionality
- **Local development only** - No need to deploy
- **Testing is mandatory** - Your app must have tests and they must pass
- **Use all available skills** - Don't limit yourself, plan and use whatever skills help you build better
- **Take your time** - There is no time limit, build something great
- **Fix all errors** - Do not submit with known bugs or errors

## Getting Started

1. **Plan first** - Spend time thinking about architecture and what skills to use
2. **Set up the project** - Initialize with pnpm, set up Prisma
3. **Build incrementally** - Don't try to do everything at once
4. **Test continuously** - Write tests and run them frequently
5. **Document as you go** - Update README while building
6. **Polish before submitting** - Make sure everything works perfectly

Good luck! Build something amazing. 🚀