"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Maximize2, Monitor } from "lucide-react";
import { profile } from "@/lib/data";

interface MorphingNavProps {
  onOpenWindow?: (id: string) => void;
  isFullScreen?: boolean;
  onToggleFullScreen?: () => void;
}

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "featured", label: "Featured" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills & Edu" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Connect" },
];

export function MorphingNav({
  onOpenWindow,
  isFullScreen = true,
  onToggleFullScreen,
}: MorphingNavProps) {
  const [expanded, setExpanded] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-[#181a18] bg-[#f3efe6]/95 px-3 py-2 text-[#1c1b18] backdrop-blur-md sm:px-5">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        {/* Brand */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-sm font-black tracking-tight text-[#1c1b18] hover:text-[#6b4423]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#181a18] bg-[#1e2d24] font-mono text-xs font-bold text-[#f3efe6]">
            SA
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
          <span className="sm:hidden">{profile.shortName}</span>
        </Link>

        {/* Always-Visible Top Menu Bar (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) =>
            isHome && onOpenWindow ? (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenWindow(item.id)}
                className="rounded-md border border-transparent px-2.5 py-1 font-mono text-xs font-bold text-[#1c1b18] transition-colors hover:border-[#181a18]/30 hover:bg-[#eae3d2] hover:text-[#6b4423]"
              >
                {item.label}
              </button>
            ) : item.id === "projects" ? (
              <Link
                key={item.id}
                href="/projects"
                className={`rounded-md px-2.5 py-1 font-mono text-xs font-bold transition-colors ${
                  pathname.startsWith("/projects")
                    ? "bg-[#1e2d24] text-[#f3efe6]"
                    : "text-[#1c1b18] hover:bg-[#eae3d2]"
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <Link
                key={item.id}
                href={`/?win=${item.id}`}
                className="rounded-md px-2.5 py-1 font-mono text-xs font-bold text-[#1c1b18] transition-colors hover:bg-[#eae3d2]"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Top-Right Monitor / Full-Screen Toggle + Instruction */}
        <div className="flex items-center gap-2">
          {isHome && onToggleFullScreen && (
            <div className="hidden items-center gap-2 md:flex">
              <span className="text-[11px] font-semibold text-[#575248]">
                {isFullScreen
                  ? "You can minimize to monitor view"
                  : "You can full screen here to view it properly"}
              </span>
              <button
                type="button"
                onClick={onToggleFullScreen}
                className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#1e2d24] px-2.5 py-1 font-mono text-xs font-bold text-[#f3efe6] shadow-[2px_2px_0px_#181a18] transition-all hover:bg-[#2a3f33]"
              >
                {isFullScreen ? (
                  <>
                    <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Monitor View</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Full Screen</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-label={expanded ? "Close navigation menu" : "Open navigation menu"}
            className="flex items-center gap-1.5 rounded-md border-2 border-[#181a18] bg-[#eae3d2] px-2.5 py-1 font-mono text-xs font-bold text-[#1c1b18] lg:hidden"
          >
            {expanded ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            <span>{expanded ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {/* Morphing Mobile Drawer */}
      {expanded && (
        <div className="mt-2.5 grid grid-cols-2 gap-2 border-t border-[#d4cab4] pt-2.5 lg:hidden">
          {NAV_ITEMS.map((item) =>
            isHome && onOpenWindow ? (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onOpenWindow(item.id);
                  setExpanded(false);
                }}
                className="rounded-md border border-[#d4cab4] bg-[#eae3d2] px-3 py-2 text-left font-mono text-xs font-bold text-[#1c1b18] hover:bg-[#d4cab4]"
              >
                {item.label}
              </button>
            ) : (
              <Link
                key={item.id}
                href={item.id === "projects" ? "/projects" : `/?win=${item.id}`}
                onClick={() => setExpanded(false)}
                className="rounded-md border border-[#d4cab4] bg-[#eae3d2] px-3 py-2 text-left font-mono text-xs font-bold text-[#1c1b18] hover:bg-[#d4cab4]"
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      )}
    </header>
  );
}
