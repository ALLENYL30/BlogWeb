import {
  getPostsByCategory,
  getPostByUrl,
  PostBriefDto,
} from "@/lib/api/blogApi";
import Sidebar from "@/components/Sidebar";
import BlogPost from "@/components/BlogPost";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = true;

type PostWithContent = PostBriefDto & {
  htmlContent?: string;
  markdownContent?: string;
  detailLoaded: boolean;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  return {
    title: `Posts in "${category}" | Allen's Blog`,
    description: `Browse all articles in the "${category}" category`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  const postsResponse = await getPostsByCategory(category);

  if (!postsResponse.success) {
    notFound();
  }

  const posts = postsResponse.result;

  const postsWithContent: PostWithContent[] = await Promise.all(
    posts.map(async (post) => {
      try {
        const detailResponse = await getPostByUrl(post.url);

        if (detailResponse.success && detailResponse.result) {
          const detail = detailResponse.result;

          if (detail.html) {
            const summary =
              detail.html.substring(0, 600) +
              (detail.html.length > 600 ? "..." : "");
            return { ...post, htmlContent: summary, detailLoaded: true };
          } else if (detail.markdown) {
            const summary =
              detail.markdown.substring(0, 600) +
              (detail.markdown.length > 600 ? "..." : "");
            return { ...post, markdownContent: summary, detailLoaded: true };
          }
        }
      } catch (error) {
        console.error(`Error fetching detail for post ${post.url}:`, error);
      }
      return { ...post, detailLoaded: false };
    })
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-bold mb-2 text-warm-body">
          Category: {category}
        </h1>
        <Link
          href="/"
          className="text-warm-secondary hover:text-warm-body transition-colors"
        >
          &larr; Back to homepage
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12">
        <div>
          {postsWithContent.length > 0 ? (
            postsWithContent.map((post) => (
              <BlogPost
                key={post.url}
                title={post.title}
                date={post.createdAt}
                author="Allen Liu"
                htmlContent={post.htmlContent}
                content={post.markdownContent}
                slug={post.url}
              />
            ))
          ) : (
            <p className="text-warm-secondary">No posts found in this category.</p>
          )}
        </div>

        <aside>
          <Sidebar type="home" />
        </aside>
      </div>
    </div>
  );
}
