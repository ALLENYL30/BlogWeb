# Blog Redesign: calv.info-inspired Editorial Style

## Problem

The current blog has a generic "AI-generated" look: blue-purple gradient header with pattern overlay, card-based layouts with shadows, busy sidebar, and default sans-serif fonts. The goal is to replace this with a warm, minimal, editorial aesthetic inspired by calv.info.

## Design

### Color Palette

| Role | Value | Usage |
|------|-------|-------|
| Background | `#f5f0e8` | Page background |
| Title | `#9b2c2c` | Article titles, links |
| Body text | `#3d3529` | Paragraphs, descriptions |
| Secondary | `#8a7e6b` | Dates, muted text |
| Link hover | `#c53030` | Hover state for links |
| Divider | `#d9cfc0` | Separators |

### Typography

- **Titles/headings:** Serif — Playfair Display or Lora (via `next/font/google`)
- **Body/prose:** Serif — Lora or Source Serif Pro
- **Nav/UI elements:** Keep Geist (already loaded)

### Header

Replace the current gradient header + nav bar with a single-line minimal header:
- Left: "Allen's Blog" in small serif
- Right: About, Archives, Projects links in Geist sans-serif
- No background color, gradient, pattern, subtitle, or scroll animation
- Thin bottom border in divider color
- Mobile: hamburger menu or horizontal scroll

### Article List (Home Page)

Each article displayed as:
- Title (red serif, clickable) with date right-aligned (small caps, secondary color)
- 1-2 line description below in body text color
- Generous vertical spacing between articles (~48-64px)
- No cards, shadows, borders, or background colors
- No "Read full article" arrow — title is the link
- Keep bottom "Checkout my complete list" link, restyle to match

### Sidebar (Simplified)

Keep but simplify. No card shadows or backgrounds. Sections separated by thin dividers or headings only.

Retained sections:
- **Author:** Photo + name + short links row (GitHub, LinkedIn)
- **Recent Posts:** Simple text list with bullets
- **Contact:** Email link + social icon links (GitHub, LinkedIn)

Removed sections:
- Quick Links (redundant with nav)
- Technologies tags

### Blog Detail Page (`/blog/[slug]`)

- Clean reading layout with serif body font
- Generous line-height (~1.8)
- Title in large serif, date below
- Category and tags remain, styled minimally
- Keep sidebar

### Archives Page

- Year headings + article list matching home page style (title + date)
- Keep sidebar

### About & Projects Pages

- Markdown content rendered in serif prose
- Keep sidebar

### Footer

Single-line centered copyright text: "© 2026 - Allen's Blog"
No border-top change — use divider color.

### Dark Mode

Remove entirely. Delete all `dark:` Tailwind classes. Remove `darkMode` from `tailwind.config.js`.

### Files to Modify

1. `src/app/globals.css` — new color variables, background, base typography
2. `tailwind.config.js` — remove darkMode, extend theme with colors/fonts
3. `src/app/layout.tsx` — add serif font imports via next/font/google
4. `src/components/Header.tsx` — full rewrite to minimal one-line nav
5. `src/components/Footer.tsx` — simplify
6. `src/components/Sidebar.tsx` — remove Quick Links and Technologies, strip card styles
7. `src/components/BlogPost.tsx` — rewrite to calv.info article list style
8. `src/app/page.tsx` — adjust layout for new article style
9. `src/app/blog/[slug]/page.tsx` — clean reading layout
10. `src/app/archives/page.tsx` — restyle
11. `src/app/about/page.tsx` — restyle
12. `src/app/projects/page.tsx` — restyle
13. `src/components/MarkdownRenderer.tsx` — update prose styling

### Verification

1. `npm run build` — builds without errors
2. `npm run dev` — all pages render correctly
3. Visual check: warm background, serif titles, no gradients/shadows/cards
4. Mobile responsive: header collapses properly, sidebar stacks below content
5. No `dark:` classes remaining in any component
