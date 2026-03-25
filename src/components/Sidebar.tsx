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
