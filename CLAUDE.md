# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `npm run dev` (uses Turbopack)
- **Build:** `npm run build`
- **Lint:** `npm run lint`
- **Start production:** `npm start`

No test framework is configured.

## Architecture

Next.js 15 (App Router) blog frontend that consumes a separate backend API (meowv.blog, a .NET API). The blog content is not stored locally — it's fetched at request time from the API and cached via Next.js revalidation (1 hour).

### Backend API

- Base URL configured via `NEXT_PUBLIC_API_BASE_URL` env var (defaults to `https://localhost:44380`)
- API spec in `swagger.json` — endpoints under `/api/meowv/blog/`
- All API client functions in `src/lib/api/blogApi.ts` — posts, categories, tags
- API returns posts grouped by year (`YearGroup[]`) via the `item` field (not `items`)
- Posts can have either `html` or `markdown` content; both must be handled

### Routing

- `/` — Home page, shows 6 most recent posts with content previews
- `/blog/[slug]` — Individual post (slug is the post's `url` field from the API)
- `/blog/category/[category]` — Posts filtered by category
- `/blog/tag/[tag]` — Posts filtered by tag
- `/archives` — All posts grouped by year
- `/about` — About page (reads from `content/about/about-me.md`)
- `/projects` — Projects page (reads from `content/projects/projects.md`)

### Key Patterns

- **Layout:** All pages share `Header` + `Footer` via root layout. Most pages use a 2/3 + 1/3 grid with `Sidebar`.
- **Server components by default:** Pages are async server components that fetch data directly. Only `Header` is a client component (for scroll/mobile menu state).
- **Markdown rendering:** `react-markdown` with `remark-gfm`. A reusable `MarkdownRenderer` component exists but isn't used everywhere — `BlogPost` and blog detail page have inline `ReactMarkdown` usage.
- **Static content:** `src/lib/markdown.ts` reads `.md` files from the `content/` directory for About and Projects pages.
- **Dark mode:** Tailwind `darkMode: "media"` (follows system preference). All components include `dark:` variants.
- **Styling:** Tailwind CSS v4 with `@tailwindcss/postcss`. No CSS modules or styled-components.

### Build Notes

- TypeScript build errors are currently ignored (`ignoreBuildErrors: true` in `next.config.ts`)
- Path alias: `@/*` maps to `./src/*`
- Deployed on Vercel with `@vercel/analytics` and `@vercel/speed-insights`
