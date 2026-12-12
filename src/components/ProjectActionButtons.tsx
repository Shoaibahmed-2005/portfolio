import React from "react";
import { Code2, Github, Play } from "lucide-react";
import type { Project } from "@/types/portfolio";

interface ProjectActionButtonsProps {
  project: Pick<Project, "codeUrl" | "codeLabel" | "codePlatform" | "videoUrl">;
  size?: "sm" | "md";
}

export function ProjectActionButtons({
  project,
  size = "sm",
}: ProjectActionButtonsProps) {
  const paddingClass = size === "md" ? "px-4 py-2.5 text-sm" : "px-3.5 py-2 text-xs sm:text-sm";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={project.codeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 rounded-md border-2 border-[#181a18] bg-[#1e2d24] font-semibold text-[#f3efe6] shadow-[2px_2px_0px_#181a18] transition-all hover:-translate-y-0.5 hover:bg-[#2a3f33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b4423] ${paddingClass}`}
      >
        {project.codePlatform === "github" ? (
          <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <Code2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
        <span>{project.codeLabel}</span>
      </a>

      {project.videoUrl ? (
        <a
          href={project.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 rounded-md border-2 border-[#181a18] bg-[#6b4423] font-semibold text-[#f3efe6] shadow-[2px_2px_0px_#181a18] transition-all hover:-translate-y-0.5 hover:bg-[#4d3018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e2d24] ${paddingClass}`}
        >
          <Play className="h-4 w-4 shrink-0 fill-current" aria-hidden="true" />
          <span>Watch Demo</span>
        </a>
      ) : (
        <span
          className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-[#8c7f6a] bg-[#eae3d2]/70 px-3 py-1.5 text-xs font-medium text-[#575248]"
          aria-label="Demo coming soon"
        >
          <Play className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
          <span>Demo coming soon</span>
        </span>
      )}
    </div>
  );
}
