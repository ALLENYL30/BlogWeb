# Blog Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the generic AI-aesthetic blog with a warm, minimal, calv.info-inspired editorial design.

**Architecture:** Pure visual redesign — no data flow or API changes. All modifications are to styling, layout, and component templates. Fonts loaded via `next/font/google`. Colors applied through CSS variables and Tailwind classes.

**Tech Stack:** Next.js 16, Tailwind CSS 4, next/font/google (Playfair Display, Lora)

**Spec:** `docs/superpowers/specs/2026-03-26-blog-redesign-design.md`

---

### Task 1: Foundation — Colors, Fonts, Global Styles

**Files:**
- Modify: `src/app/globals.css`
- Modify: `tailwind.config.js`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Update `src/app/layout.tsx` — add serif fonts**

Import Playfair Display and Lora via `next/font/google`. Add CSS variables for them alongside existing Geist fonts. Remove Geist_Mono (unused after redesign).

```tsx
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Playfair_Display, Lora } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Allen's Blog",
  description:
    "Blog about Microsoft technologies (.NET, ASP.NET Core, Blazor, EF Core, WPF, TypeScript, etc.)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${playfair.variable} ${lora.variable} antialiased`}
      >
        <Header />
        <main className="max-w-4xl mx-auto px-6 py-8">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Rewrite `src/app/globals.css`**

Replace all CSS variables, remove dark mode media queries, update prose styles to warm palette.

```css
@import "tailwindcss";

:root {
  --background: #f5f0e8;
  --foreground: #3d3529;
  --title: #9b2c2c;
  --secondary: #8a7e6b;
  --link-hover: #c53030;
  --divider: #d9cfc0;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-title: var(--title);
  --color-secondary: var(--secondary);
  --color-link-hover: var(--link-hover);
  --color-divider: var(--divider);
  --font-sans: var(--font-geist-sans);
  --font-serif-display: var(--font-playfair);
  --font-serif-body: var(--font-lora);
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-lora), Georgia, serif;
}

/* Prose styling for article content */
.prose {
  line-height: 1.8;
  word-wrap: break-word;
  overflow-wrap: break-word;
  color: var(--foreground);
}

.prose h1 {
  font-family: var(--font-playfair), Georgia, serif;
  font-size: 2rem;
  font-weight: 700;
  margin-top: 1.5rem;
  margin-bottom: 1rem;
  color: var(--foreground);
}

.prose h2 {
  font-family: var(--font-playfair), Georgia, serif;
  font-size: 1.5rem;
  font-weight: 600;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
  color: var(--foreground);
}

.prose h3 {
  font-family: var(--font-playfair), Georgia, serif;
  font-size: 1.25rem;
  font-weight: 600;
  margin-top: 1.25rem;
  margin-bottom: 0.5rem;
}

.prose p {
  margin-bottom: 1rem;
}

.prose ul,
.prose ol {
  margin: 1rem 0;
  padding-left: 1.5rem;
}

.prose ul {
  list-style-type: disc;
}

.prose ol {
  list-style-type: decimal;
}

.prose li {
  margin-bottom: 0.5rem;
}

.prose a {
  color: var(--title);
  text-decoration: none;
}

.prose a:hover {
  color: var(--link-hover);
  text-decoration: underline;
}

.prose img {
  max-width: 100%;
  border-radius: 0.25rem;
  margin: 1.5rem 0;
}

.prose hr {
  border: 0;
  border-top: 1px solid var(--divider);
  margin: 2rem 0;
}

.prose pre {
  overflow-x: auto;
  padding: 1rem;
  background-color: #ede8df;
  border-radius: 0.375rem;
  margin: 1.5rem 0;
}

.prose code {
  background-color: #ede8df;
  padding: 0.2rem 0.4rem;
  border-radius: 0.25rem;
  font-family: var(--font-geist-sans), monospace;
  font-size: 0.875em;
}

.prose pre code {
  background-color: transparent;
  padding: 0;
  border-radius: 0;
  word-break: break-all;
  white-space: pre-wrap;
}

/* Post summary styling */
.post-summary {
  line-height: 1.6;
  color: var(--foreground);
}

.post-summary p {
  margin-bottom: 1rem;
}

.post-summary img {
  display: none;
}

/* Project specific styles */
.projects-content img {
  max-width: 100%;
  height: auto;
  border-radius: 0.5rem;
}
```

- [ ] **Step 3: Update `tailwind.config.js`**

Remove `darkMode`, add custom colors/fonts.

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          bg: '#f5f0e8',
          title: '#9b2c2c',
          body: '#3d3529',
          secondary: '#8a7e6b',
          hover: '#c53030',
          divider: '#d9cfc0',
        },
      },
    },
  },
  plugins: [],
};
```

- [ ] **Step 4: Verify build**

Run: `npm run build`
Expected: Builds successfully with no errors.

- [ ] **Step 5: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx tailwind.config.js
git commit -m "update: redesign foundation - warm palette, serif fonts, remove dark mode CSS"
```

---

### Task 2: Header — Minimal One-Line Nav

**Files:**
- Modify: `src/components/Header.tsx`

- [ ] **Step 1: Rewrite `src/components/Header.tsx`**

Replace the entire 300-line gradient header with a minimal one-line nav. Remove `"use client"` — no longer needs scroll/state management.

```tsx
import Link from "next/link";

const Header = () => {
  return (
    <header className="border-b border-warm-divider">
      <div className="max-w-4xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link
          href="/"
          className="font-[family-name:var(--font-playfair)] text-lg text-warm-body hover:text-warm-title transition-colors"
        >
          Allen&apos;s Blog
        </Link>
        <nav className="flex gap-6 text-sm font-[family-name:var(--font-geist-sans)]">
          <Link
            href="/about"
            className="text-warm-secondary hover:text-warm-body transition-colors"
          >
            About
          </Link>
          <Link
            href="/archives"
            className="text-warm-secondary hover:text-warm-body transition-colors"
          >
            Archives
          </Link>
          <Link
            href="/projects"
            className="text-warm-secondary hover:text-warm-body transition-colors"
          >
            Projects
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Header.tsx
git commit -m "update: minimal one-line header replacing gradient nav"
```

---

### Task 3: Footer — Simplify

**Files:**
- Modify: `src/components/Footer.tsx`

- [ ] **Step 1: Rewrite `src/components/Footer.tsx`**

```tsx
const Footer = () => {
  return (
    <footer className="border-t border-warm-divider mt-16 py-6 text-center text-warm-secondary text-sm">
      <div className="max-w-4xl mx-auto px-6">
        &copy; {new Date().getFullYear()} &mdash; Allen&apos;s Blog
      </div>
    </footer>
  );
};

export default Footer;
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Footer.tsx
git commit -m "update: simplify footer to single copyright line"
```

---

### Task 4: BlogPost Component — Article List Style

**Files:**
- Modify: `src/components/BlogPost.tsx`

- [ ] **Step 1: Rewrite `src/components/BlogPost.tsx`**

Replace card-based layout with calv.info-style article entry: red serif title (clickable) + right-aligned date + description. No ReactMarkdown needed — just show plain text summary.

```tsx
import Link from "next/link";

type BlogPostProps = {
  title: string;
  date: string;
  author: string;
  content?: string;
  htmlContent?: string;
  slug: string;
};

const BlogPost = ({
  title,
  date,
  content = "",
  htmlContent,
  slug,
}: BlogPostProps) => {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  // Extract plain text summary from HTML or markdown
  let summary = "";
  if (htmlContent) {
    summary = htmlContent.replace(/<[^>]*>/g, "").substring(0, 200);
  } else if (content) {
    summary = content.replace(/[#*`\[\]]/g, "").substring(0, 200);
  }
  if (summary.length >= 200) summary += "...";

  return (
    <article className="mb-12">
      <div className="flex justify-between items-baseline gap-4">
        <h2 className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl font-bold">
          <Link
            href={`/blog/${slug}`}
            className="text-warm-title hover:text-warm-hover transition-colors"
          >
            {title}
          </Link>
        </h2>
        <time className="text-warm-secondary text-sm whitespace-nowrap uppercase tracking-wide">
          {formattedDate}
        </time>
      </div>
      {summary && (
        <p className="mt-2 text-warm-body leading-relaxed">{summary}</p>
      )}
    </article>
  );
};

export default BlogPost;
```

- [ ] **Step 2: Commit**

```bash
git add src/components/BlogPost.tsx
git commit -m "update: BlogPost to calv.info article list style"
```

---

### Task 5: Sidebar — Simplify

**Files:**
- Modify: `src/components/Sidebar.tsx`

- [ ] **Step 1: Rewrite `src/components/Sidebar.tsx`**

Keep Author + Recent Posts + Contact. Remove Quick Links and Technologies. Strip card shadows and backgrounds.

```tsx
import Link from "next/link";
import Image from "next/image";
import { getPosts } from "@/lib/api/blogApi";

type SidebarProps = {
  type: "about" | "projects" | "home" | "archives";
};

const Sidebar = async ({ type }: SidebarProps) => {
  const response = await getPosts(1, 10);

  let posts: { title: string; url: string }[] = [];
  if (response && response.success && response.result && response.result.item) {
    posts = response.result.item
      .flatMap((yearGroup) =>
        yearGroup.posts.map((post) => ({
          title: post.title || "Untitled Post",
          url: post.url,
        }))
      )
      .slice(0, 5);
  }

  return (
    <div className="space-y-8">
      {/* Author */}
      <div>
        <div className="flex flex-col items-center">
          <Image
            src="/author.jpg"
            alt="Allen Liu"
            width={96}
            height={96}
            className="rounded-full mb-3"
            priority
          />
          <h2 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-warm-body">
            Allen Liu
          </h2>
          <div className="flex gap-4 mt-2">
            <a
              href="https://github.com/ALLENYL30"
              target="_blank"
              rel="noopener noreferrer"
              className="text-warm-secondary hover:text-warm-body transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/zzyliu74/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-warm-secondary hover:text-warm-body transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Recent Posts */}
      <div className="border-t border-warm-divider pt-6">
        <h3 className="font-[family-name:var(--font-playfair)] text-sm uppercase tracking-wider text-warm-secondary mb-4">
          Recent Posts
        </h3>
        <ul className="space-y-2">
          {posts.length > 0 ? (
            posts.map((post) => (
              <li key={post.url}>
                <Link
                  href={`/blog/${post.url}`}
                  className="text-warm-title hover:text-warm-hover transition-colors text-sm leading-snug"
                >
                  {post.title}
                </Link>
              </li>
            ))
          ) : (
            <li className="text-warm-secondary text-sm">No posts available</li>
          )}
        </ul>
      </div>

      {/* Contact */}
      <div className="border-t border-warm-divider pt-6">
        <h3 className="font-[family-name:var(--font-playfair)] text-sm uppercase tracking-wider text-warm-secondary mb-4">
          Contact
        </h3>
        <div className="flex flex-col gap-1 text-sm">
          <a
            href="mailto:zzyliu71@gmail.com"
            className="text-warm-title hover:text-warm-hover transition-colors"
          >
            zzyliu71@gmail.com
          </a>
          <div className="flex gap-4 mt-1">
            <a
              href="https://github.com/ALLENYL30"
              target="_blank"
              rel="noopener noreferrer"
              className="text-warm-secondary hover:text-warm-body transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/zzyliu74/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-warm-secondary hover:text-warm-body transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Sidebar.tsx
git commit -m "update: simplify sidebar - keep author, recent posts, contact"
```

---

### Task 6: Home Page — New Layout

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Rewrite `src/app/page.tsx`**

Use new BlogPost style. Adjust grid. Remove debug logging.

```tsx
import BlogPost from "@/components/BlogPost";
import Sidebar from "@/components/Sidebar";
import { getPosts, getPostByUrl, PostBriefDto } from "@/lib/api/blogApi";
import Link from "next/link";

type PostWithContent = PostBriefDto & {
  htmlContent?: string;
  markdownContent?: string;
  detailLoaded: boolean;
};

export default async function Home() {
  const response = await getPosts(1, 10);

  let posts: PostBriefDto[] = [];
  if (response.success && response.result?.item) {
    posts = response.result.item.flatMap((yearGroup) => yearGroup.posts || []);
  }

  const postsWithContent: PostWithContent[] = await Promise.all(
    posts.slice(0, 6).map(async (post) => {
      try {
        const detailResponse = await getPostByUrl(post.url);
        if (detailResponse.success && detailResponse.result) {
          const detail = detailResponse.result;
          if (detail.html) {
            return { ...post, htmlContent: detail.html.substring(0, 600), detailLoaded: true };
          } else if (detail.markdown) {
            return { ...post, markdownContent: detail.markdown.substring(0, 600), detailLoaded: true };
          }
        }
      } catch (error) {
        console.error(`Error fetching detail for post ${post.url}:`, error);
      }
      return { ...post, detailLoaded: false };
    })
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12">
      <div>
        {postsWithContent && postsWithContent.length > 0 ? (
          <>
            {postsWithContent.map((post) => (
              <BlogPost
                key={post.url}
                title={post.title || "Untitled Post"}
                date={post.createdAt || new Date().toISOString()}
                author="Allen Liu"
                htmlContent={post.htmlContent}
                content={post.markdownContent}
                slug={post.url}
              />
            ))}

            <div className="mt-8 pt-8 border-t border-warm-divider">
              <p className="text-warm-body">
                Want more?{" "}
                <Link
                  href="/archives"
                  className="text-warm-title hover:text-warm-hover transition-colors underline"
                >
                  See all posts
                </Link>
              </p>
            </div>
          </>
        ) : (
          <div className="py-8">
            <p className="text-warm-secondary">No posts found. Please check your API connection.</p>
          </div>
        )}
      </div>

      <aside>
        <Sidebar type="home" />
      </aside>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/page.tsx
git commit -m "update: home page layout for editorial style"
```

---

### Task 7: Blog Detail Page — Clean Reading Layout

**Files:**
- Modify: `src/app/blog/[slug]/page.tsx`

- [ ] **Step 1: Rewrite `src/app/blog/[slug]/page.tsx`**

Strip card styling. Use serif typography. Keep sidebar.

```tsx
import Sidebar from "@/components/Sidebar";
import { getPostByUrl } from "@/lib/api/blogApi";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ComponentPropsWithoutRef } from "react";

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const response = await getPostByUrl(slug);

  if (!response.success || !response.result) {
    return { title: "Post Not Found" };
  }

  return {
    title: `${response.result.title} | Allen's Blog`,
    description: `Read about ${response.result.title}`,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const response = await getPostByUrl(slug);

  if (!response.success || !response.result) {
    return notFound();
  }

  const post = response.result;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12">
      <article>
        <header className="mb-8">
          <h1 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold text-warm-body leading-tight">
            {post.title}
          </h1>
          <div className="mt-3 text-warm-secondary text-sm flex items-center gap-2">
            <time dateTime={post.createdAt}>
              {new Date(post.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            {post.category && (
              <>
                <span>&mdash;</span>
                <span>{post.category.name}</span>
              </>
            )}
          </div>
        </header>

        <div className="prose max-w-none">
          {post.html ? (
            <div dangerouslySetInnerHTML={{ __html: post.html }} />
          ) : post.markdown ? (
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                pre: (props: ComponentPropsWithoutRef<"pre">) => (
                  <pre className="overflow-auto" {...props} />
                ),
                code: ({
                  inline,
                  ...props
                }: { inline?: boolean } & ComponentPropsWithoutRef<"code">) =>
                  inline ? (
                    <code {...props} />
                  ) : (
                    <code className="break-words whitespace-pre-wrap" {...props} />
                  ),
              }}
            >
              {post.markdown}
            </ReactMarkdown>
          ) : (
            <p className="text-warm-secondary">No content available.</p>
          )}
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="mt-8 pt-4 border-t border-warm-divider">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag.alias}
                  className="text-warm-secondary text-sm"
                >
                  #{tag.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </article>

      <aside>
        <Sidebar type="home" />
      </aside>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add "src/app/blog/[slug]/page.tsx"
git commit -m "update: blog detail page with clean editorial reading layout"
```

---

### Task 8: Archives, About, Projects Pages + MarkdownRenderer

**Files:**
- Modify: `src/app/archives/page.tsx`
- Modify: `src/app/about/page.tsx`
- Modify: `src/app/projects/page.tsx`
- Modify: `src/components/MarkdownRenderer.tsx`
- Modify: `src/app/blog/category/[category]/page.tsx`
- Modify: `src/app/blog/tag/[tag]/page.tsx`

- [ ] **Step 1: Rewrite `src/app/archives/page.tsx`**

Strip dark mode classes, use warm palette, match editorial style.

```tsx
import Link from "next/link";
import { getPosts, YearGroup } from "@/lib/api/blogApi";
import Sidebar from "@/components/Sidebar";

export default async function ArchivesPage() {
  const response = await getPosts(1, 100);
  const yearGroups: YearGroup[] =
    response.success && response.result?.item ? response.result.item : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12">
      <div>
        <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-bold mb-8 text-warm-body">
          Archives
        </h1>

        {yearGroups.length > 0 ? (
          yearGroups.map((yearGroup) => (
            <div key={yearGroup.year} className="mb-10">
              <h2 className="font-[family-name:var(--font-playfair)] text-xl font-bold mb-4 text-warm-body">
                {yearGroup.year}
              </h2>
              <ul className="space-y-3">
                {yearGroup.posts?.map((post) => (
                  <li key={post.url} className="flex items-baseline justify-between gap-4">
                    <Link
                      href={`/blog/${post.url}`}
                      className="text-warm-title hover:text-warm-hover transition-colors"
                    >
                      {post.title || "Untitled Post"}
                    </Link>
                    <span className="text-warm-secondary text-sm whitespace-nowrap">
                      {new Date(post.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          <p className="text-warm-secondary">No posts found.</p>
        )}
      </div>

      <aside>
        <Sidebar type="archives" />
      </aside>
    </div>
  );
}
```

- [ ] **Step 2: Update `src/app/about/page.tsx`**

Remove card styling (bg-white, shadow, rounded-lg). Use warm grid.

```tsx
import { readMarkdownFile } from "@/lib/markdown";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import Sidebar from "@/components/Sidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Me | Allen's Blog",
  description: "Learn more about me and my experience",
};

export default async function AboutPage() {
  const content = await readMarkdownFile("about-me", "about");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12">
      <div>
        <MarkdownRenderer content={content} />
      </div>
      <aside>
        <Sidebar type="about" />
      </aside>
    </div>
  );
}
```

- [ ] **Step 3: Update `src/app/projects/page.tsx`**

Same pattern as about page.

```tsx
import { readMarkdownFile } from "@/lib/markdown";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import Sidebar from "@/components/Sidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Projects | Allen's Blog",
  description: "Explore my portfolio of projects and applications",
};

export default async function ProjectsPage() {
  const content = await readMarkdownFile("projects", "projects");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12">
      <div>
        <MarkdownRenderer content={content} className="projects-content" />
      </div>
      <aside>
        <Sidebar type="projects" />
      </aside>
    </div>
  );
}
```

- [ ] **Step 4: Update `src/components/MarkdownRenderer.tsx`**

Remove dark mode prose class.

```tsx
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ComponentPropsWithoutRef } from "react";

type MarkdownRendererProps = {
  content: string;
  className?: string;
};

const MarkdownRenderer = ({
  content,
  className = "",
}: MarkdownRendererProps) => {
  return (
    <div className={`prose max-w-none overflow-hidden ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre: (props: ComponentPropsWithoutRef<"pre">) => (
            <pre className="overflow-auto" {...props} />
          ),
          code: ({
            inline,
            ...props
          }: { inline?: boolean } & ComponentPropsWithoutRef<"code">) =>
            inline ? (
              <code {...props} />
            ) : (
              <code className="break-words whitespace-pre-wrap" {...props} />
            ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
```

- [ ] **Step 5: Update `src/app/blog/category/[category]/page.tsx`**

Remove dark mode classes, use warm palette and editorial grid. Keep async params.

- [ ] **Step 6: Update `src/app/blog/tag/[tag]/page.tsx`**

Same as category page — remove dark mode, use warm palette and editorial grid. Keep async params.

- [ ] **Step 7: Commit**

```bash
git add src/app/archives/page.tsx src/app/about/page.tsx src/app/projects/page.tsx src/components/MarkdownRenderer.tsx "src/app/blog/category/[category]/page.tsx" "src/app/blog/tag/[tag]/page.tsx"
git commit -m "update: archives, about, projects, category, tag pages to editorial style"
```

---

### Task 9: Final Verification

- [ ] **Step 1: Run build**

Run: `npm run build`
Expected: Builds successfully with no errors.

- [ ] **Step 2: Check for remaining dark mode classes**

Run: `grep -r "dark:" src/`
Expected: No matches.

- [ ] **Step 3: Visual check with dev server**

Run: `npm run dev`
Check each page: `/`, `/archives`, `/about`, `/projects`, `/blog/<any-slug>`
Expected: Warm background, serif titles, no gradients/shadows/cards, sidebar present.

- [ ] **Step 4: Final commit if any cleanup needed**
