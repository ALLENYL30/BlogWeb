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
