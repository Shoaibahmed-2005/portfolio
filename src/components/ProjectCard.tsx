import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { ProjectActionButtons } from "./ProjectActionButtons";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="os-card flex flex-col justify-between rounded-lg p-5 transition-transform hover:-translate-y-0.5">
      <div>
        <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
          {project.categories.map((cat) => (
            <span
              key={cat}
              className="rounded border border-[#6b4423]/30 bg-[#6b4423]/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#4d3018]"
            >
              {cat}
            </span>
          ))}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="group inline-flex items-center gap-1.5 text-lg font-bold text-[#1c1b18] hover:text-[#6b4423] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b4423]"
        >
          <span>{project.title}</span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            aria-hidden="true"
          />
        </Link>

        <p className="mt-2 text-sm leading-relaxed text-[#3a362e]">
          {project.summary}
        </p>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#d4cab4] bg-[#f3efe6] px-2 py-0.5 text-xs font-medium text-[#3a362e]"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 6 && (
            <span className="rounded border border-[#d4cab4] bg-[#f3efe6] px-2 py-0.5 text-xs font-medium text-[#575248]">
              +{project.techStack.length - 6} more
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 border-t border-[#d4cab4] pt-4">
        <ProjectActionButtons project={project} />
      </div>
    </article>
  );
}
