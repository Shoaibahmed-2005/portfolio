"use client";

import React, { useState, useMemo } from "react";
import { PROJECT_CATEGORIES } from "@/lib/data";
import type { Project, ProjectCategory } from "@/types/portfolio";
import { ProjectCard } from "./ProjectCard";

interface ProjectFilterBarProps {
  projects: Project[];
}

export function ProjectFilterBar({ projects }: ProjectFilterBarProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.categories.includes(activeCategory));
  }, [projects, activeCategory]);

  return (
    <div>
      {/* Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-6 flex flex-wrap gap-2"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          const count =
            category === "All"
              ? projects.length
              : projects.filter((p) => p.categories.includes(category)).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`inline-flex items-center gap-1.5 rounded-md border-2 px-3 py-1.5 text-xs font-bold transition-all sm:text-sm ${
                isActive
                  ? "border-[#181a18] bg-[#1e2d24] text-[#f3efe6] shadow-[2px_2px_0px_#181a18]"
                  : "border-[#c7bca4] bg-[#eae3d2] text-[#3a362e] hover:border-[#6b4423] hover:text-[#1c1b18]"
              }`}
            >
              <span>{category}</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] ${
                  isActive
                    ? "bg-[#f3efe6]/20 text-[#f3efe6]"
                    : "bg-[#d4cab4]/70 text-[#3a362e]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filteredProjects.length === 0 ? (
        <div className="os-card rounded-lg p-8 text-center text-sm text-[#575248]">
          No projects found in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
