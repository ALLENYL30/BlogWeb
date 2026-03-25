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
