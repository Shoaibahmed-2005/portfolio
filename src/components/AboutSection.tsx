"use client";

import React from "react";
import {
  Trophy,
  Gamepad2,
  Users,
  Heart,
  Calendar,
  Cpu,
  Github,
  Linkedin,
  Mail,
  Download,
} from "lucide-react";
import aboutData from "@/data/about.json";
import { profile } from "@/lib/data";
import { ProtectedImage } from "./ProtectedImage";

const HOBBY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  sports: Trophy,
  gaming: Gamepad2,
  friends: Users,
  family: Heart,
  planning: Calendar,
  tech: Cpu,
};

export function AboutSection() {
  return (
    <div className="space-y-8">
      {/* Header & Quick Links */}
      <div className="flex flex-col gap-5 border-b border-[#d4cab4] pb-5 sm:flex-row sm:items-center">
        <ProtectedImage
          src={profile.photos.about}
          alt="Portrait of Shoaib Ahmed Sheriff"
          className="mx-auto h-36 w-36 shrink-0 rounded-lg border-2 border-[#181a18] bg-[#eae3d2] shadow-[4px_4px_0px_#181a18] sm:mx-0 sm:h-40 sm:w-40"
          imgClassName="h-full w-full object-cover object-top"
        />
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#6b4423]">
            {profile.location}
          </p>
          <h3 className="mt-1 text-2xl font-black text-[#1c1b18] sm:text-3xl">
            {profile.name}
          </h3>
          <p className="mt-1.5 text-sm text-[#3a362e]">{aboutData.subtitle}</p>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#1e2d24] px-3 py-1.5 text-xs font-bold text-[#f3efe6] hover:bg-[#2a3f33]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#eae3d2] px-3 py-1.5 text-xs font-bold text-[#1c1b18] hover:bg-[#d4cab4]"
            >
              <Linkedin className="h-3.5 w-3.5 text-[#6b4423]" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#eae3d2] px-3 py-1.5 text-xs font-bold text-[#1c1b18] hover:bg-[#d4cab4]"
            >
              <Mail className="h-3.5 w-3.5 text-[#6b4423]" aria-hidden="true" />
              Email
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                download="Resume_Shoaib_Ahmed.pdf"
                className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#6b4423] px-3 py-1.5 text-xs font-bold text-[#f3efe6] hover:bg-[#4d3018]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download Resume
              </a>
            )}
          </div>
        </div>
      </div>

      {/* 1. My Story — Vertical Scroll Timeline */}
      <section aria-labelledby="about-story-heading">
        <h4
          id="about-story-heading"
          className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-[#6b4423]"
        >
          1. {aboutData.storyHeading}
        </h4>

        <ol className="relative space-y-4 border-l-2 border-[#6b4423]/40 pl-5">
          {aboutData.chapters.map((chapter) => (
            <li
              key={chapter.id}
              className="os-card relative rounded-lg p-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-0.5"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[27px] top-5 h-3 w-3 rounded-full border-2 border-[#181a18] bg-[#c47d2b]"
              />
              <p className="font-mono text-xs font-bold uppercase tracking-wide text-[#6b4423]">
                {chapter.label}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#1c1b18]">
                {chapter.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 2. How I Work — G.R.I.N.D + Ronaldo Accent */}
      <section aria-labelledby="about-work-heading">
        <h4
          id="about-work-heading"
          className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-[#6b4423]"
        >
          2. {aboutData.howIWorkHeading}
        </h4>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-start">
          <div className="space-y-3 md:col-span-8">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5">
              {aboutData.acronym.map((item) => (
                <div
                  key={item.letter}
                  className="os-card flex flex-row items-center gap-3 rounded-lg p-3 sm:flex-col sm:items-start sm:gap-1.5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border-2 border-[#181a18] bg-[#1e2d24] font-mono text-sm font-black text-[#f3efe6]">
                    {item.letter}
                  </span>
                  <div>
                    <p className="text-xs font-black uppercase tracking-wide text-[#1c1b18]">
                      {item.word}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-[#3a362e]">
                      {item.line}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="rounded-md border border-[#d4cab4] bg-[#eae3d2]/80 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-[#3a362e] sm:text-sm">
              {aboutData.planningNote}
            </p>
          </div>

          {/* Small framed Ronaldo accent */}
          <figure className="os-card mx-auto w-44 shrink-0 rounded-lg p-2.5 md:col-span-4 md:w-full">
            <ProtectedImage
              src={aboutData.ronaldoImage.src}
              alt={aboutData.ronaldoImage.alt}
              className="aspect-square w-full rounded border border-[#181a18] bg-[#152019]"
              imgClassName="h-full w-full object-cover object-top"
            />
            <figcaption className="mt-2 text-[11px] font-semibold leading-snug text-[#3a362e]">
              {aboutData.ronaldoImage.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 3. Beyond Work — Hobbies + Image 3 */}
      <section aria-labelledby="about-beyond-heading">
        <h4
          id="about-beyond-heading"
          className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-[#6b4423]"
        >
          3. {aboutData.beyondWorkHeading}
        </h4>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
            {aboutData.hobbies.map((hobby) => {
              const Icon = HOBBY_ICONS[hobby.id] ?? Cpu;
              return (
                <div
                  key={hobby.id}
                  className="os-card flex items-start gap-2.5 rounded-lg p-3"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[#181a18]/30 bg-[#f3efe6] text-[#6b4423]">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#1c1b18]">
                      {hobby.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-[#3a362e]">
                      {hobby.phrase}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <ProtectedImage
            src={aboutData.closingImage.src}
            alt={aboutData.closingImage.alt}
            className="mx-auto h-44 w-44 shrink-0 rounded-lg border-2 border-[#181a18] bg-[#eae3d2] shadow-[4px_4px_0px_#181a18] sm:mx-0"
            imgClassName="h-full w-full object-cover object-top"
          />
        </div>
      </section>
    </div>
  );
}
