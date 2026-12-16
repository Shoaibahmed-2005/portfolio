"use client";

import React, { useEffect, useState } from "react";
import { Minus, Square, X } from "lucide-react";

interface OSWindowProps {
  id: string;
  title: string;
  zIndex: number;
  initialPosition: { x: number; y: number };
  widthClass?: string;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  children: React.ReactNode;
}

export function OSWindow({
  title,
  zIndex,
  initialPosition,
  widthClass = "md:w-[760px]",
  onFocus,
  onClose,
  onMinimize,
  children,
}: OSWindowProps) {
  const [pos, setPos] = useState(initialPosition);
  const [maximized, setMaximized] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if (maximized || !isDesktop) return;
    if ((e.target as HTMLElement).closest("button")) return;

    onFocus();
    const startX = e.clientX - pos.x;
    const startY = e.clientY - pos.y;

    const onMove = (moveEvent: PointerEvent) => {
      const nextX = Math.max(8, Math.min(window.innerWidth - 260, moveEvent.clientX - startX));
      const nextY = Math.max(8, Math.min(window.innerHeight - 140, moveEvent.clientY - startY));
      setPos({ x: nextX, y: nextY });
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const windowStyle: React.CSSProperties = !isDesktop
    ? { zIndex }
    : maximized
      ? { zIndex, left: 10, top: 10, right: 10, bottom: 10 }
      : {
        zIndex,
        left: `${pos.x}px`,
        top: `${pos.y}px`,
      };

  return (
    <section
      aria-label={title}
      onMouseDown={onFocus}
      style={windowStyle}
      className={`os-window flex flex-col overflow-hidden rounded-md transition-shadow ${!isDesktop
          ? "fixed inset-x-2.5 top-14 bottom-16"
          : maximized
            ? "absolute inset-2.5"
            : `absolute ${widthClass} md:max-h-[calc(100%-24px)]`
        }`}
    >
      {/* Window Title Bar */}
      <div
        onPointerDown={handleDragStart}
        className="os-window-bar flex shrink-0 touch-none cursor-grab items-center justify-between border-b-2 border-[#181a18] px-3 py-2 active:cursor-grabbing"
      >
        <div className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#c47d2b]" />
          <h2 className="font-mono text-xs font-bold tracking-wider uppercase sm:text-sm">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onMinimize}
            aria-label={`Minimize ${title}`}
            className="hidden h-6 w-6 items-center justify-center rounded border border-[#f3efe6]/30 bg-[#2a3f33] text-[#f3efe6] hover:bg-[#3b5e49] md:flex"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setMaximized((prev) => !prev)}
            aria-label={maximized ? `Restore ${title}` : `Maximize ${title}`}
            className="hidden h-6 w-6 items-center justify-center rounded border border-[#f3efe6]/30 bg-[#2a3f33] text-[#f3efe6] hover:bg-[#3b5e49] md:flex"
          >
            <Square className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="flex h-6 w-6 items-center justify-center rounded border border-[#f3efe6]/30 bg-[#6b4423] text-[#f3efe6] hover:bg-[#8a572d]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="os-scroll flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6">
        {children}
      </div>
    </section>
  );
}
