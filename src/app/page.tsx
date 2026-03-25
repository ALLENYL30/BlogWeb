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
