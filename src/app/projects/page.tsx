import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/lib/data";
import { MorphingNav } from "@/components/MorphingNav";
import { ProjectFilterBar } from "@/components/ProjectFilterBar";

export const metadata = {
  title: "All Projects — Shoaib Ahmed Sheriff",
  description:
    "Explore projects across Software Development, AI & ML, AI Workflows, and AI Agents.",
};

export default function ProjectsPage() {
  return (
    <div className="desktop-surface min-h-screen px-4 pt-20 pb-16 sm:px-8">
      <MorphingNav />

      <main className="mx-auto max-w-6xl">
        <div className="os-window overflow-hidden rounded-md">
          <div className="os-window-bar flex items-center justify-between border-b-2 border-[#181a18] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#c47d2b]" />
              <span className="font-mono text-xs font-bold uppercase tracking-wider sm:text-sm">
                Projects Directory ({projects.length})
              </span>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded border border-[#f3efe6]/30 bg-[#2a3f33] px-2.5 py-1 font-mono text-xs font-bold text-[#f3efe6] hover:bg-[#3b5e49]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Desktop
            </Link>
          </div>

          <div className="p-5 sm:p-8">
            <div className="mb-6 border-b border-[#d4cab4] pb-5">
              <h1 className="text-3xl font-black tracking-tight text-[#1c1b18] sm:text-4xl">
                All Projects
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#3a362e]">
                Filter by role focus below. Every card links to a plain-English
                architecture breakdown, its source code or Hugging Face Space, and
                demo video where available.
              </p>
            </div>

            <ProjectFilterBar projects={projects} />
          </div>
        </div>
      </main>
    </div>
  );
}
