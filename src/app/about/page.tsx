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
