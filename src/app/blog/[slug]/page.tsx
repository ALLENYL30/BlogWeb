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
