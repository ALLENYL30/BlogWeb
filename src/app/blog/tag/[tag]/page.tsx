import { getPostsByCategory } from "@/lib/api/blogApi";
import Sidebar from "@/components/Sidebar";
import BlogPost from "@/components/BlogPost";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;

  return {
    title: `Posts tagged "${tag}" | Allen's Blog`,
    description: `Browse all articles tagged with "${tag}"`,
  };
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;

  const postsResponse = await getPostsByCategory(tag);

  if (!postsResponse.success) {
    notFound();
  }

  const posts = postsResponse.result;

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-bold mb-2 text-warm-body">
          Tag: {tag}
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
          {posts.length > 0 ? (
            posts.map((post) => (
              <BlogPost
                key={post.url}
                title={post.title}
                date={post.createdAt}
                author="Allen Liu"
                slug={post.url}
              />
            ))
          ) : (
            <p className="text-warm-secondary">No posts found with this tag.</p>
          )}
        </div>

        <aside>
          <Sidebar type="home" />
        </aside>
      </div>
    </div>
  );
}
