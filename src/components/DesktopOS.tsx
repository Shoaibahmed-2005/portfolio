"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  User,
  Star,
  FolderGit2,
  GraduationCap,
  FileText,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Copy,
  Check,
  Trash2,
  LayoutGrid,
  ArrowRight,
  Download,
  MapPin,
  Award,
  Briefcase,
  Cpu,
  ArrowUpDown,
} from "lucide-react";
import { profile, projects, getFeaturedProjects } from "@/lib/data";
import { ProtectedImage } from "./ProtectedImage";
import { MorphingNav } from "./MorphingNav";
import { OSWindow } from "./OSWindow";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilterBar } from "./ProjectFilterBar";

type WindowId =
  | "about"
  | "featured"
  | "projects"
  | "experience"
  | "skills"
  | "resume"
  | "contact";

interface WindowConfig {
  id: WindowId;
  title: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  initialPos: { x: number; y: number };
  widthClass: string;
}

const WINDOWS: WindowConfig[] = [
  {
    id: "about",
    title: "About Me",
    label: "About Me",
    icon: User,
    initialPos: { x: 110, y: 18 },
    widthClass: "md:w-[700px]",
  },
  {
    id: "featured",
    title: "Featured Projects (Top 5)",
    label: "Featured",
    icon: Star,
    initialPos: { x: 145, y: 24 },
    widthClass: "md:w-[800px]",
  },
  {
    id: "projects",
    title: "All Projects",
    label: "Projects",
    icon: FolderGit2,
    initialPos: { x: 165, y: 16 },
    widthClass: "md:w-[860px]",
  },
  {
    id: "experience",
    title: "Experience (Year by Year)",
    label: "Experience",
    icon: Briefcase,
    initialPos: { x: 185, y: 30 },
    widthClass: "md:w-[740px]",
  },
  {
    id: "skills",
    title: "Skills, Education & Certifications",
    label: "Skills & Edu",
    icon: GraduationCap,
    initialPos: { x: 175, y: 26 },
    widthClass: "md:w-[760px]",
  },
  {
    id: "resume",
    title: "Resume",
    label: "Resume",
    icon: FileText,
    initialPos: { x: 205, y: 20 },
    widthClass: "md:w-[740px]",
  },
  {
    id: "contact",
    title: "Connect With Me",
    label: "Connect",
    icon: Mail,
    initialPos: { x: 235, y: 36 },
    widthClass: "md:w-[580px]",
  },
];

export function DesktopOS() {
  const [booting, setBooting] = useState(true);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [openWindows, setOpenWindows] = useState<WindowId[]>([]);
  const [minimizedWindows, setMinimizedWindows] = useState<WindowId[]>([]);
  const [zOrder, setZOrder] = useState<WindowId[]>([]);
  const [launchOpen, setLaunchOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [expYearFilter, setExpYearFilter] = useState<"All" | number>("All");
  const [expSortDesc, setExpSortDesc] = useState(true);

  const featuredProjects = getFeaturedProjects();
  const isAboutVisible =
    openWindows.includes("about") && !minimizedWindows.includes("about");

  const expYears = useMemo(() => {
    const yrs = Array.from(new Set(profile.experience.map((e) => e.year)));
    return yrs.sort((a, b) => b - a);
  }, []);

  const sortedExperience = useMemo(() => {
    const filtered =
      expYearFilter === "All"
        ? profile.experience
        : profile.experience.filter((e) => e.year === expYearFilter);
    return [...filtered].sort((a, b) =>
      expSortDesc ? b.year - a.year : a.year - b.year
    );
  }, [expYearFilter, expSortDesc]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const winParam = params.get("win") as WindowId | null;
    if (winParam && WINDOWS.some((w) => w.id === winParam)) {
      setOpenWindows([winParam]);
      setZOrder([winParam]);
    }

    const seen = sessionStorage.getItem("shoaib_os_booted");
    if (seen) {
      setBooting(false);
      return;
    }
    const timer = setTimeout(() => {
      sessionStorage.setItem("shoaib_os_booted", "1");
      setBooting(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const openWindow = (id: WindowId) => {
    setLaunchOpen(false);
    setMinimizedWindows((prev) => prev.filter((w) => w !== id));
    setOpenWindows((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setZOrder((prev) => [...prev.filter((w) => w !== id), id]);
  };

  const closeWindow = (id: WindowId) => {
    setOpenWindows((prev) => prev.filter((w) => w !== id));
    setMinimizedWindows((prev) => prev.filter((w) => w !== id));
    setZOrder((prev) => prev.filter((w) => w !== id));
  };

  const minimizeWindow = (id: WindowId) => {
    setMinimizedWindows((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const focusWindow = (id: WindowId) => {
    setMinimizedWindows((prev) => prev.filter((w) => w !== id));
    setZOrder((prev) => [...prev.filter((w) => w !== id), id]);
  };

  const clearAllWindows = () => {
    setOpenWindows([]);
    setMinimizedWindows([]);
    setZOrder([]);
    setLaunchOpen(false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  if (booting) {
    return (
      <div
        onClick={() => {
          sessionStorage.setItem("shoaib_os_booted", "1");
          setBooting(false);
        }}
        className="desktop-surface flex min-h-screen cursor-pointer flex-col items-center justify-center px-6 text-[#f3efe6]"
      >
        <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-xl border-2 border-[#f3efe6] bg-[#152019] shadow-[6px_6px_0px_rgba(0,0,0,0.4)]">
          <span className="font-mono text-3xl font-black tracking-tighter text-[#f3efe6]">
            SA
          </span>
        </div>
        <h1 className="text-center text-3xl font-black tracking-tight sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.25em] text-[#eae3d2]/80">
          Loading Portfolio OS...
        </p>
        <div className="mt-4 h-1.5 w-48 overflow-hidden rounded-full bg-[#152019]">
          <div className="h-full w-full origin-left animate-pulse rounded-full bg-[#c47d2b]" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 ${
        isFullScreen
          ? "desktop-surface"
          : "bg-[#141714] md:flex md:flex-col md:items-center md:justify-center md:p-4 lg:p-6"
      }`}
    >
      {/* Outer Retro Monitor Frame (visible on md+ when not in full screen) */}
      <div
        className={
          isFullScreen
            ? "flex min-h-screen w-full flex-col"
            : "flex min-h-screen w-full flex-col md:min-h-0 md:h-[90vh] md:w-full md:max-w-[1340px] md:rounded-2xl md:border-4 md:border-[#2c2a25] md:bg-[#d8d2c3] md:p-4 md:shadow-[0_28px_70px_rgba(0,0,0,0.65)]"
        }
      >
        {/* Inner CRT Screen */}
        <div
          className={`desktop-surface relative flex flex-1 flex-col overflow-hidden ${
            isFullScreen
              ? "min-h-screen"
              : "md:rounded-lg md:border-4 md:border-[#181a18] md:shadow-inner"
          }`}
        >
          {/* Always-Visible Top Navbar */}
          <MorphingNav
            onOpenWindow={(id) => openWindow(id as WindowId)}
            isFullScreen={isFullScreen}
            onToggleFullScreen={() => setIsFullScreen((prev) => !prev)}
          />

          {/* Workspace Area strictly between Top Navbar and Bottom Taskbar */}
          <div className="relative flex flex-1 flex-col overflow-hidden">
          {/* Big Bold White Marquee Ticker running BEHIND Shoaib on Desktop (md+) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[22%] z-0 hidden select-none overflow-hidden md:block"
          >
            <div className="animate-marquee whitespace-nowrap">
              <span className="mx-6 text-[50px] font-black uppercase tracking-tighter text-white/90 sm:text-[80px] lg:text-[106px]">
                {profile.marqueeText}
              </span>
              <span className="mx-6 text-[50px] font-black uppercase tracking-tighter text-white/90 sm:text-[80px] lg:text-[106px]">
                {profile.marqueeText}
              </span>
            </div>
            <div className="animate-marquee-slow mt-1 whitespace-nowrap">
              <span className="mx-6 text-[34px] font-extrabold uppercase tracking-tight text-white/35 sm:text-[54px] lg:text-[68px]">
                PYTHON · NEXT.JS · FASTAPI · PYTORCH · AWS · GCP · AI AGENTS ·
              </span>
              <span className="mx-6 text-[34px] font-extrabold uppercase tracking-tight text-white/35 sm:text-[54px] lg:text-[68px]">
                PYTHON · NEXT.JS · FASTAPI · PYTORCH · AWS · GCP · AI AGENTS ·
              </span>
            </div>
          </div>

          {/* Permanent Right-Side Photo 2 on Desktop (md+) (hidden when About Me window is open) */}
          <div
            className={`pointer-events-none absolute right-0 bottom-0 z-10 hidden w-full justify-end transition-opacity duration-300 md:right-4 md:flex lg:right-8 ${
              isAboutVisible ? "opacity-0" : "opacity-100"
            }`}
          >
            <div className="relative flex flex-col items-end">
              <ProtectedImage
                src={profile.photos.desktop}
                alt="Shoaib Ahmed Sheriff speaking at an event"
                className="h-[360px] w-[400px] lg:h-[460px] lg:w-[500px]"
                imgClassName="h-full w-full object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1e2d24] to-transparent"
              />
            </div>
          </div>

          {/* Main Desktop Workspace */}
          <main className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 py-4 pb-6 sm:px-6 md:py-5">
            {/* Mobile-Only Clean Hero Band (Marquee + Unobstructed Photo 2) */}
            {!isAboutVisible && (
              <div className="relative mb-4 overflow-hidden rounded-xl border border-[#f3efe6]/20 bg-[#152019]/50 pt-3 md:hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-5 z-0 select-none overflow-hidden"
                >
                  <div className="animate-marquee whitespace-nowrap">
                    <span className="mx-4 text-4xl font-black uppercase tracking-tighter text-white/85">
                      {profile.marqueeText}
                    </span>
                    <span className="mx-4 text-4xl font-black uppercase tracking-tighter text-white/85">
                      {profile.marqueeText}
                    </span>
                  </div>
                </div>
                <div className="relative z-10 flex justify-center">
                  <ProtectedImage
                    src={profile.photos.desktop}
                    alt="Shoaib Ahmed Sheriff speaking at an event"
                    className="h-56 w-64"
                    imgClassName="h-full w-full object-contain object-bottom drop-shadow-[0_12px_20px_rgba(0,0,0,0.55)]"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
              {/* Larger Desktop Icons Grid */}
              <div className="md:col-span-5 lg:col-span-4">
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-3 md:gap-3.5">
                  {WINDOWS.map((win) => {
                    const Icon = win.icon;
                    const isOpen = openWindows.includes(win.id);
                    return (
                      <button
                        key={win.id}
                        type="button"
                        onClick={() => openWindow(win.id)}
                        className={`group flex flex-col items-center justify-center rounded-xl border-2 p-3 text-center transition-all hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3efe6] ${
                          isOpen
                            ? "border-[#f3efe6] bg-[#6b4423]/90 text-[#f3efe6] shadow-[4px_4px_0px_#152019]"
                            : "border-[#f3efe6]/25 bg-[#152019]/75 text-[#f3efe6] backdrop-blur-sm hover:border-[#f3efe6] hover:bg-[#2a3f33]/90"
                        }`}
                      >
                        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg border-2 border-[#181a18] bg-[#f3efe6] text-[#1c1b18] shadow-[2px_2px_0px_#181a18] transition-transform group-hover:scale-105 sm:h-14 sm:w-14">
                          <Icon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-[11px] font-bold tracking-wide sm:text-xs">
                          {win.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Desktop Identity Card — positioned cleanly at bottom-left so marquee stays visible */}
              <div className="flex flex-col justify-end md:col-span-7 lg:col-span-8 md:pt-56 lg:pt-64">
                <div className="mt-2 max-w-md rounded-xl border-2 border-[#f3efe6]/30 bg-[#152019]/90 p-4 text-[#f3efe6] shadow-[4px_4px_0px_rgba(0,0,0,0.35)] backdrop-blur-md">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#c47d2b]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{profile.location}</span>
                  </div>
                  <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                    {profile.name}
                  </h1>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#eae3d2]/90 sm:text-sm">
                    B.Tech AI &amp; Data Science (GPA 9.0/10, 2027). Enterprise
                    software, AI agents &amp; workflows, and cloud systems.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => openWindow("featured")}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#f3efe6] bg-[#f3efe6] px-3 py-1.5 text-xs font-bold text-[#1c1b18] hover:bg-[#eae3d2]"
                    >
                      <Star className="h-3.5 w-3.5 text-[#6b4423]" />
                      Featured Work
                    </button>
                    <Link
                      href="/projects"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#f3efe6]/40 bg-[#2a3f33] px-3 py-1.5 text-xs font-bold text-[#f3efe6] hover:bg-[#3b5e49]"
                    >
                      All Projects
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </main>

          {/* Open OS Windows */}
          {openWindows.map((winId) => {
            if (minimizedWindows.includes(winId)) return null;
            const cfg = WINDOWS.find((w) => w.id === winId)!;
            const zIndex = 30 + zOrder.indexOf(winId);

            return (
              <OSWindow
                key={winId}
                id={winId}
                title={cfg.title}
                zIndex={zIndex}
                initialPosition={cfg.initialPos}
                widthClass={cfg.widthClass}
                onFocus={() => focusWindow(winId)}
                onClose={() => closeWindow(winId)}
                onMinimize={() => minimizeWindow(winId)}
              >
                {winId === "about" && (
                  <div className="space-y-6">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                      <ProtectedImage
                        src={profile.photos.about}
                        alt="Portrait of Shoaib Ahmed Sheriff"
                        className="h-44 w-44 shrink-0 rounded-lg border-2 border-[#181a18] bg-[#eae3d2] shadow-[4px_4px_0px_#181a18]"
                        imgClassName="h-full w-full object-cover object-top"
                      />
                      <div>
                        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#6b4423]">
                          {profile.location}
                        </p>
                        <h3 className="mt-1 text-2xl font-black text-[#1c1b18] sm:text-3xl">
                          {profile.name}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#3a362e]">
                          {profile.intro}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2.5">
                          <a
                            href={profile.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#1e2d24] px-3 py-1.5 text-xs font-bold text-[#f3efe6] hover:bg-[#2a3f33]"
                          >
                            <Github className="h-3.5 w-3.5" />
                            GitHub
                          </a>
                          <a
                            href={profile.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#eae3d2] px-3 py-1.5 text-xs font-bold text-[#1c1b18] hover:bg-[#d4cab4]"
                          >
                            <Linkedin className="h-3.5 w-3.5 text-[#6b4423]" />
                            LinkedIn
                          </a>
                          <a
                            href={`mailto:${profile.email}`}
                            className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#eae3d2] px-3 py-1.5 text-xs font-bold text-[#1c1b18] hover:bg-[#d4cab4]"
                          >
                            <Mail className="h-3.5 w-3.5 text-[#6b4423]" />
                            Email
                          </a>
                          {profile.resumeUrl && (
                            <a
                              href={profile.resumeUrl}
                              download
                              className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#6b4423] px-3 py-1.5 text-xs font-bold text-[#f3efe6] hover:bg-[#4d3018]"
                            >
                              <Download className="h-3.5 w-3.5" />
                              Download Resume
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {winId === "featured" && (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d4cab4] pb-3">
                      <div>
                        <h3 className="text-xl font-black text-[#1c1b18]">
                          Featured Projects
                        </h3>
                        <p className="text-xs text-[#575248]">
                          Five strongest builds across AI workflows, agents, ML, and full-stack software.
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => openWindow("projects")}
                          className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#1e2d24] px-3 py-1.5 text-xs font-bold text-[#f3efe6] hover:bg-[#2a3f33]"
                        >
                          View all projects
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        <Link
                          href="/projects"
                          className="inline-flex items-center gap-1 rounded-md border-2 border-[#181a18] bg-[#eae3d2] px-3 py-1.5 text-xs font-bold text-[#1c1b18] hover:bg-[#d4cab4]"
                        >
                          Full Page
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                      {featuredProjects.map((project) => (
                        <ProjectCard key={project.slug} project={project} />
                      ))}
                    </div>
                  </div>
                )}

                {winId === "projects" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d4cab4] pb-3">
                      <div>
                        <h3 className="text-xl font-black text-[#1c1b18]">
                          All Projects ({projects.length})
                        </h3>
                        <p className="text-xs text-[#575248]">
                          Filter by role category or click any title for the full architecture breakdown.
                        </p>
                      </div>
                      <Link
                        href="/projects"
                        className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#eae3d2] px-3 py-1.5 text-xs font-bold text-[#1c1b18] hover:bg-[#d4cab4]"
                      >
                        Open Dedicated Page
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <ProjectFilterBar projects={projects} />
                  </div>
                )}

                {winId === "experience" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d4cab4] pb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setExpYearFilter("All")}
                          className={`rounded-md border-2 px-3 py-1 font-mono text-xs font-bold ${
                            expYearFilter === "All"
                              ? "border-[#181a18] bg-[#1e2d24] text-[#f3efe6]"
                              : "border-[#c7bca4] bg-[#eae3d2] text-[#3a362e]"
                          }`}
                        >
                          All Years
                        </button>
                        {expYears.map((yr) => (
                          <button
                            key={yr}
                            type="button"
                            onClick={() => setExpYearFilter(yr)}
                            className={`rounded-md border-2 px-3 py-1 font-mono text-xs font-bold ${
                              expYearFilter === yr
                                ? "border-[#181a18] bg-[#1e2d24] text-[#f3efe6]"
                                : "border-[#c7bca4] bg-[#eae3d2] text-[#3a362e]"
                            }`}
                          >
                            {yr}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setExpSortDesc((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#181a18] bg-[#eae3d2] px-2.5 py-1 font-mono text-xs font-bold text-[#1c1b18] hover:bg-[#d4cab4]"
                      >
                        <ArrowUpDown className="h-3.5 w-3.5 text-[#6b4423]" />
                        {expSortDesc ? "Newest First" : "Oldest First"}
                      </button>
                    </div>

                    <div className="space-y-3">
                      {sortedExperience.map((exp) => (
                        <div key={`${exp.company}-${exp.period}`} className="os-card rounded-lg p-4">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <div>
                              <h4 className="text-base font-black text-[#1c1b18]">
                                {exp.role}
                              </h4>
                              <p className="font-mono text-xs font-bold text-[#6b4423]">
                                {exp.company}
                              </p>
                            </div>
                            <div className="text-right font-mono text-xs text-[#575248]">
                              <div className="font-bold text-[#1c1b18]">{exp.period}</div>
                              <div>{exp.location}</div>
                            </div>
                          </div>
                          <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[#3a362e] sm:text-sm">
                            {exp.highlights.map((h) => (
                              <li key={h}>{h}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {winId === "skills" && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="mb-3 flex items-center gap-2 text-lg font-black text-[#1c1b18]">
                        <GraduationCap className="h-5 w-5 text-[#6b4423]" />
                        Education
                      </h3>
                      {profile.education.map((edu) => (
                        <div key={edu.degree} className="os-card rounded-lg p-4">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="font-bold text-[#1c1b18]">{edu.degree}</h4>
                            <span className="font-mono text-xs font-bold text-[#6b4423]">
                              {edu.period} · GPA {edu.gpa}
                            </span>
                          </div>
                          <p className="mt-1 text-sm font-medium text-[#3a362e]">
                            {edu.institution}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h3 className="mb-3 flex items-center gap-2 text-lg font-black text-[#1c1b18]">
                        <Cpu className="h-5 w-5 text-[#6b4423]" />
                        Technical Skills
                      </h3>
                      <div className="space-y-3">
                        {profile.skills.map((group) => (
                          <div key={group.group} className="os-card rounded-lg p-3.5">
                            <h4 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-[#6b4423]">
                              {group.group}
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                              {group.items.map((item) => (
                                <span
                                  key={item}
                                  className="rounded border border-[#d4cab4] bg-[#f3efe6] px-2.5 py-1 text-xs font-semibold text-[#1c1b18]"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="mb-3 flex items-center gap-2 text-lg font-black text-[#1c1b18]">
                        <Award className="h-5 w-5 text-[#6b4423]" />
                        Certifications
                      </h3>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {profile.certifications.map((cert) => (
                          <div key={cert.title} className="os-card rounded-lg p-3.5">
                            <span className="rounded bg-[#6b4423]/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#4d3018]">
                              {cert.category}
                            </span>
                            <h4 className="mt-1.5 text-sm font-bold text-[#1c1b18]">
                              {cert.title}
                            </h4>
                            <p className="mt-0.5 text-xs text-[#3a362e]">
                              {cert.issuer}
                            </p>
                            <div className="mt-2">
                              {cert.url ? (
                                <a
                                  href={cert.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-bold text-[#6b4423] hover:underline"
                                >
                                  Verify Credential <ExternalLink className="h-3 w-3" />
                                </a>
                              ) : (
                                <span className="font-mono text-[11px] text-[#575248]">
                                  Credential link unavailable
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {winId === "resume" && (
                  <div className="space-y-4">
                    <div className="os-card flex flex-wrap items-center justify-between gap-3 rounded-lg p-4">
                      <div>
                        <h3 className="text-lg font-black text-[#1c1b18]">
                          {profile.name} — Resume
                        </h3>
                        <p className="text-xs text-[#575248]">
                          B.Tech AI &amp; Data Science · Graduating 2027 · GPA 9.0/10
                        </p>
                      </div>
                      {profile.resumeUrl && (
                        <div className="flex gap-2">
                          <a
                            href={profile.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#eae3d2] px-3 py-2 text-xs font-bold text-[#1c1b18] hover:bg-[#d4cab4]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Open Tab
                          </a>
                          <a
                            href={profile.resumeUrl}
                            download="Resume_Shoaib_Ahmed.pdf"
                            className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#6b4423] px-3.5 py-2 text-xs font-bold text-[#f3efe6] hover:bg-[#4d3018]"
                          >
                            <Download className="h-3.5 w-3.5" />
                            Download PDF
                          </a>
                        </div>
                      )}
                    </div>

                    {profile.resumeUrl && (
                      <>
                        <div className="hidden overflow-hidden rounded-lg border-2 border-[#181a18] bg-white md:block">
                          <iframe
                            src={profile.resumeUrl}
                            title="Resume of Shoaib Ahmed Sheriff"
                            className="h-[420px] w-full"
                          />
                        </div>
                        <div className="os-card space-y-2.5 rounded-lg p-4 md:hidden">
                          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#6b4423]">
                            Resume Highlights
                          </h4>
                          <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#3a362e]">
                            <li>B.Tech AI &amp; Data Science · GPA 9.0/10 (2027)</li>
                            <li>3 Internships: DudeX Innovations, VayuMithra, FluentX</li>
                            <li>1st Place (INR 45,000) — Odoo Hackathon (SunPower)</li>
                            <li>Top 3% of 31,000 teams — Meta PyTorch Hackathon</li>
                            <li>Top 6 Finalist — StockSense Inventory System</li>
                          </ul>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {winId === "contact" && (
                  <div className="space-y-4">
                    <p className="text-sm text-[#3a362e]">
                      Based in Chennai and open to relocating anywhere. Open to full-time roles, internships, and select AI &amp; software engineering builds — reach out for hiring inquiries or project discussions.
                    </p>

                    <div className="os-card rounded-lg p-4">
                      <p className="font-mono text-xs font-bold uppercase text-[#6b4423]">
                        Direct Email
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={`mailto:${profile.email}`}
                          className="text-sm font-bold text-[#1c1b18] underline decoration-[#6b4423] underline-offset-4 hover:text-[#6b4423]"
                        >
                          {profile.email}
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1.5 rounded border border-[#181a18] bg-[#f3efe6] px-2.5 py-1 text-xs font-bold text-[#1c1b18] hover:bg-[#d4cab4]"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#1e2d24]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <a
                        href={profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="os-card flex items-center justify-between rounded-lg p-3.5 font-bold text-[#1c1b18] hover:bg-[#d4cab4]"
                      >
                        <span className="flex items-center gap-2 text-sm">
                          <Github className="h-4 w-4 text-[#6b4423]" />
                          GitHub
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                      </a>
                      <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="os-card flex items-center justify-between rounded-lg p-3.5 font-bold text-[#1c1b18] hover:bg-[#d4cab4]"
                      >
                        <span className="flex items-center gap-2 text-sm">
                          <Linkedin className="h-4 w-4 text-[#6b4423]" />
                          LinkedIn
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                      </a>
                      <a
                        href={profile.huggingface}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="os-card flex items-center justify-between rounded-lg p-3.5 font-bold text-[#1c1b18] hover:bg-[#d4cab4]"
                      >
                        <span className="flex items-center gap-2 text-sm">
                          <Cpu className="h-4 w-4 text-[#6b4423]" />
                          Hugging Face
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                      </a>
                    </div>
                  </div>
                )}
              </OSWindow>
            );
          })}

          {/* Bottom Launch Drawer */}
          {launchOpen && (
            <div className="absolute bottom-2 left-3 z-50 w-72 rounded-xl border-2 border-[#181a18] bg-[#f3efe6] p-3 text-[#1c1b18] shadow-[6px_6px_0px_rgba(10,14,11,0.5)]">
              <div className="mb-2 border-b border-[#d4cab4] pb-2">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#6b4423]">
                  Launch Menu
                </p>
              </div>
              <div className="space-y-1">
                {WINDOWS.map((win) => {
                  const Icon = win.icon;
                  return (
                    <button
                      key={win.id}
                      type="button"
                      onClick={() => openWindow(win.id)}
                      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-semibold hover:bg-[#eae3d2]"
                    >
                      <Icon className="h-4 w-4 text-[#6b4423]" />
                      <span>{win.title}</span>
                    </button>
                  );
                })}
                <Link
                  href="/projects"
                  onClick={() => setLaunchOpen(false)}
                  className="mt-1 flex w-full items-center justify-between rounded-lg border border-[#181a18] bg-[#1e2d24] px-3 py-2 text-xs font-bold text-[#f3efe6] hover:bg-[#2a3f33]"
                >
                  <span>Browse Full Projects Page</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* End Workspace Area */}
          </div>

          {/* Bottom Taskbar with Launch + Open Tabs + Clear All */}
          <footer className="relative z-40 mt-auto border-t-2 border-[#181a18] bg-[#eae3d2]/95 px-3 py-2 text-[#1c1b18] backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
              <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
                <button
                  type="button"
                  onClick={() => setLaunchOpen((prev) => !prev)}
                  aria-expanded={launchOpen}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#1e2d24] px-3 py-1.5 font-mono text-xs font-bold text-[#f3efe6] shadow-[2px_2px_0px_#181a18] hover:bg-[#2a3f33]"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Launch</span>
                </button>

                {openWindows.map((winId) => {
                  const cfg = WINDOWS.find((w) => w.id === winId)!;
                  const isMin = minimizedWindows.includes(winId);
                  const isTop = zOrder[zOrder.length - 1] === winId && !isMin;
                  return (
                    <button
                      key={winId}
                      type="button"
                      onClick={() => focusWindow(winId)}
                      className={`shrink-0 rounded-md border-2 px-3 py-1 font-mono text-xs font-bold transition-colors ${
                        isTop
                          ? "border-[#181a18] bg-[#6b4423] text-[#f3efe6]"
                          : "border-[#181a18]/40 bg-[#f3efe6] text-[#1c1b18] hover:bg-[#d4cab4]"
                      }`}
                    >
                      {cfg.label}
                    </button>
                  );
                })}
              </div>

              {openWindows.length > 0 && (
                <button
                  type="button"
                  onClick={clearAllWindows}
                  aria-label="Clear all open windows"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#6b4423] px-3 py-1.5 font-mono text-xs font-bold text-[#f3efe6] shadow-[2px_2px_0px_#181a18] transition-all hover:bg-[#4d3018]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear All</span>
                </button>
              )}
            </div>
          </footer>
        </div>

        {/* Monitor Chin with Power LED (when in Monitor View) */}
        {!isFullScreen && (
          <div className="mt-2 hidden items-center justify-between px-3 md:flex">
            <span className="font-mono text-[11px] font-bold tracking-widest text-[#575248] uppercase">
              SHOAIB-OS · CRT-2026
            </span>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#3b5e49] shadow-[0_0_6px_#3b5e49]" />
              <span className="font-mono text-[10px] font-bold text-[#575248]">
                POWER
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
