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
