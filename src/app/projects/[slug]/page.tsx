import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock } from "lucide-react";
import { projects, getProjectBySlug } from "@/lib/data";
import { MorphingNav } from "@/components/MorphingNav";
import { ProjectActionButtons } from "@/components/ProjectActionButtons";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Shoaib Ahmed Sheriff`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="desktop-surface min-h-screen px-4 pt-20 pb-16 sm:px-8">
      <MorphingNav />

      <main className="mx-auto max-w-4xl">
        <article className="os-window overflow-hidden rounded-md">
          {/* Window Bar */}
          <div className="os-window-bar flex items-center justify-between border-b-2 border-[#181a18] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#c47d2b]" />
              <span className="font-mono text-xs font-bold uppercase tracking-wider sm:text-sm">
                Project / {project.title}
              </span>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded border border-[#f3efe6]/30 bg-[#2a3f33] px-2.5 py-1 font-mono text-xs font-bold text-[#f3efe6] hover:bg-[#3b5e49]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Projects
            </Link>
          </div>

          <div className="space-y-8 p-5 sm:p-9">
            {/* Header & Top Action Buttons */}
            <header className="border-b border-[#d4cab4] pb-6">
              <div className="mb-3 flex flex-wrap gap-2">
                {project.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded border border-[#6b4423]/35 bg-[#6b4423]/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-[#4d3018]"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              <h1 className="text-3xl font-black tracking-tight text-[#1c1b18] sm:text-4xl">
                {project.title}
              </h1>
              <p className="mt-2.5 text-base font-medium leading-relaxed text-[#3a362e]">
                {project.summary}
              </p>

              <div className="mt-5">
                <ProjectActionButtons project={project} size="md" />
              </div>
            </header>

            {/* 1. What it is */}
            <section>
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#6b4423]">
                1. What it is
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#1c1b18] sm:text-base">
                {project.details.whatItIs}
              </p>
            </section>

            {/* 2. What problem it solves */}
            <section>
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#6b4423]">
                2. What problem it solves
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#1c1b18] sm:text-base">
                {project.details.problem}
              </p>
            </section>

            {/* 3. Need for it */}
            <section>
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#6b4423]">
                3. Need for it
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#1c1b18] sm:text-base">
                {project.details.need}
              </p>
            </section>

            {/* 4. Why I built it */}
            <section>
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#6b4423]">
                4. Why I built it
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#1c1b18] sm:text-base">
                {project.details.whyIBuiltIt}
              </p>
            </section>

            {/* 5. Scope */}
            <section>
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#6b4423]">
                5. Scope
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="os-card rounded-lg p-4">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-[#1e2d24]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    What it does
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#3a362e] sm:text-sm">
                    {project.details.scope.does.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="font-bold text-[#1e2d24]">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="os-card rounded-lg p-4">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-[#6b4423]">
                    <Clock className="h-4 w-4 shrink-0" />
                    What it does not do yet
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#3a362e] sm:text-sm">
                    {project.details.scope.doesNotYet.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="font-bold text-[#6b4423]">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 6. Tech stack */}
            <section>
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#6b4423]">
                6. Tech stack
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#181a18]/30 bg-[#eae3d2] px-3 py-1 text-xs font-bold text-[#1c1b18] sm:text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* 7. How it works */}
            <section>
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#6b4423]">
                7. How it works
              </h2>
              <ol className="mt-3 space-y-2.5">
                {project.details.howItWorks.map((step, idx) => (
                  <li
                    key={step}
                    className="os-card flex items-start gap-3 rounded-lg p-3.5 text-sm leading-relaxed text-[#1c1b18]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1e2d24] font-mono text-xs font-bold text-[#f3efe6]">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* 8. Bottom Code / Demo Buttons */}
            <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#d4cab4] pt-6">
              <ProjectActionButtons project={project} size="md" />
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6b4423] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to all projects
              </Link>
            </footer>
          </div>
        </article>
      </main>
    </div>
  );
}
