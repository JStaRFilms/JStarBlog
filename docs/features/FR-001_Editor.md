# FR-001: Rich Text Editor (TipTap v2)

## Overview

Block-based rich text editor with Notion-style slash commands, markdown shortcuts, toolbar controls, bubble menu, and support for multiple content types (text, headings, lists, code, images, embeds).

## User Story

As an admin, I want a Notion-style block editor with slash commands, markdown shortcuts, and embeds, so that I can write rich content naturally.

---

## Core Components

### EditorContent (Client Component)
The main TipTap editor instance. Wraps `@tiptap/react` `EditorContent`.

### EditorToolbar (Client Component)
Fixed toolbar with formatting buttons: bold, italic, strikethrough, headings (H1-H3), lists (ordered, unordered, task), blockquote, code block, image, link, horizontal rule.

### BubbleMenu (Client Component)
Floating menu on text selection: bold, italic, link, code, highlight.

### SlashCommandMenu (Client Component)
Triggered by `/` key. Shows command palette: Heading 1-3, Bulleted List, Numbered List, Task List, Quote, Code Block, Image, Divider, Table, YouTube Embed.

---

## TipTap Extensions

### Required (MUS)
| Extension | Package | Purpose |
|-----------|---------|---------|
| StarterKit | `@tiptap/starter-kit` | Basic nodes/marks (paragraph, bold, italic, heading, list, etc.) |
| Placeholder | `@tiptap/extension-placeholder` | "Type '/' for commands..." placeholder |
| Link | `@tiptap/extension-link` | Clickable links |
| Image | `@tiptap/extension-image` | Image blocks |
| Code Block (Shiki) | Custom extension wrapping Shiki | Server-rendered syntax highlighting |
| TaskList + TaskItem | `@tiptap/extension-task-list` | Checkbox lists |
| CharacterCount | `@tiptap/extension-character-count` | Word/character count |

### Should-Have
| Extension | Package | Purpose |
|-----------|---------|---------|
| Table | `@tiptap/extension-table` | Table support |
| YouTube | `@tiptap/extension-youtube` | YouTube embeds |
| Underline | `@tiptap/extension-underline` | Underline formatting |
| Highlight | `@tiptap/extension-highlight` | Text highlighting |
| Typography | `@tiptap/extension-typography` | Smart quotes, dashes |

### Custom Extensions
| Extension | Purpose |
|-----------|---------|
| SlashCommand | Notion-style `/` command palette |
| CodeBlockShiki | Wrap code blocks with Shiki highlighting on render |

---

## Data Flow

```
User types in editor
       ↓
TipTap processes input (extensions handle formatting)
       ↓
Editor state → TipTap JSON (editor.getJSON())
       ↓
On save → Server Action `createPost` / `updatePost`
       ↓
Post.content (Json field in Prisma) stores TipTap JSON
       ↓
On public view → generateHTML(content, extensions) renders to HTML
```

---

## Editor Configuration

```typescript
// Approximate editor setup shape
const editor = useEditor({
  extensions: [
    StarterKit.configure({
      heading: { levels: [1, 2, 3] },
      codeBlock: false, // Replaced by custom Shiki extension
    }),
    Placeholder.configure({
      placeholder: "Type '/' for commands...",
    }),
    Link.configure({ openOnClick: false }),
    Image,
    TaskList,
    TaskItem.configure({ nested: true }),
    CharacterCount,
    // Custom extensions
    SlashCommand,
    CodeBlockShiki,
  ],
  content: initialContent, // TipTap JSON from DB
  editorProps: {
    attributes: {
      class: 'prose dark:prose-invert max-w-none focus:outline-none',
    },
  },
});
```

---

## Acceptance Criteria

- [ ] TipTap editor renders and is editable
- [ ] Toolbar buttons toggle formatting (bold, italic, headings, lists, etc.)
- [ ] Bubble menu appears on text selection
- [ ] Slash command menu appears on typing `/`
- [ ] Slash commands insert the correct block type
- [ ] Markdown shortcuts work (e.g., `#` → heading, `**` → bold, `-` → list)
- [ ] Images can be inserted via toolbar or slash command
- [ ] Code blocks render with syntax highlighting (Shiki)
- [ ] Editor content serializes to JSON (`editor.getJSON()`)
- [ ] Editor content can be loaded from JSON (initial content)
- [ ] Character/word count displays in editor footer
- [ ] Editor is responsive (usable on tablet+)
- [ ] `'use client'` directive is on all editor components
- [ ] No `useEffect` for data fetching — content passed as props

---

*Feature Requirement • FR-001 • MUS*
