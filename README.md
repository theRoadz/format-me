# FormatMe

FormatMe is a dual-purpose productivity tool built with [Next.js](https://nextjs.org), designed to help content creators clean up links and format posts for social media.

## Features

### 1. Link Stripper (`/`)
Quickly convert Markdown-formatted links into clean, plain text.
- **Input:** `[Link Text](https://example.com)`
- **Output:** `Link Text https://example.com`
- **Use Case:** Perfect for cleaning up newsletters or copied content where you want to keep the URL visible but remove the Markdown syntax.

### 2. Twitter/X Formatter (`/twitter`)
A "Power Editor" for composing long-form posts for X (Twitter).
- **Rich Text Styles:** Convert plain text to Unicode **Bold**, *Italic*, `Monospace`, and *Script* to stand out on the timeline.
- **Emoji Sidebar:** Dedicated side panel with popular emojis for quick insertion.
- **Character Counter:** Tracks your text length against the 25,000 character limit for Premium posts.
- **History System:** Robust custom Undo/Redo (`Ctrl+Z`, `Ctrl+Y`) that tracks text changes and formatting steps.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React / SVG

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `src/app/page.tsx` - Link Stripper (Home)
- `src/app/twitter/page.tsx` - Twitter Formatter logic
- `src/components/Navbar.tsx` - Main navigation

## License
MIT