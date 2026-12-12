<div align="center">

# Shoaib Ahmed Sheriff — Retro OS Portfolio

**An interactive, retro-desktop portfolio built with Next.js 16, TypeScript, and Tailwind CSS — engineered for recruiters, hiring managers, and engineering collaborators.**

[![Next.js](https://img.shields.io/badge/Next.js-16-181a18?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel Ready](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

</div>

---

## Overview

This repository powers the personal portfolio of **Shoaib Ahmed Sheriff** (B.Tech in Artificial Intelligence & Data Science, B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai · GPA 9.0/10 · Graduating 2027).

Instead of a static one-page scroll, the site is designed as an **interactive Retro Desktop OS** wrapped in a toggleable CRT Monitor bezel, paired with an always-visible top navigation bar, dedicated SEO-friendly project routes, and a single-file JSON content architecture so new projects, experiences, and demo videos can be added without touching UI code.

---

## Key Features

- **Dual Display Modes (Monitor View & Full Screen):** Desktop visitors can switch seamlessly between a framed CRT monitor view and full-screen desktop mode using the top-right toggle, with contextual guidance.
- **Retro OS Window Manager:**
  - Single-instance window behavior (clicking an open icon or nav item focuses the existing window rather than spawning duplicates).
  - Draggable, minimizable, and maximizable windows on desktop; responsive full-screen modals on mobile.
  - Prominent **Clear All** button in the bottom taskbar to close all open windows in one click.
- **Consistent Top Navigation Bar:** Always-visible navigation (`About`, `Featured`, `Projects`, `Experience`, `Skills & Edu`, `Resume`, `Connect`) across the desktop and all `/projects` routes, with a morphing mobile drawer.
- **Role-Based Project Filtering:** Instant client-side filtering across **All | Software Development | AI & ML | AI Workflows | AI Agents** in both the OS window and the dedicated `/projects` page.
- **8-Section Project Case Studies (`/projects/[slug]`):** Every project has a statically generated detail page covering *What it is*, *What problem it solves*, *Need for it*, *Why I built it*, *Scope*, *Tech stack*, *How it works*, and prominent **View Code / View Space** + **Watch Demo** actions.
- **Year-by-Year Experience Explorer:** Filter and sort internships by year (`All Years`, `2026`, `2025`, `Newest First` / `Oldest First`).
- **Resume Viewer & Download:** Embedded PDF preview and direct download for `Resume_Shoaib_ahmed.pdf`.
- **Media & Browser Security Hardening:**
  - Personal photos are rendered onto HTML5 `<canvas>` elements with a transparent guard layer, disabled right-click context menu, disabled drag-and-drop, and `user-select: none`.
  - HTTP security headers (`Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) configured in `next.config.ts`.

---

## Architecture

```mermaid
flowchart TD
    Data["src/data/profile.json & projects.json"] --> Lib["src/lib/data.ts"]
    Lib --> Home["/ (DesktopOS.tsx)"]
    Lib --> Projects["/projects (ProjectFilterBar.tsx)"]
    Lib --> Detail["/projects/[slug] (8-Section Case Study)"]
    Home --> Nav["MorphingNav.tsx (Persistent Top Bar)"]
    Projects --> Nav
    Detail --> Nav
    Home --> Win["OSWindow.tsx (Draggable / Single-Instance)"]
    Home --> Guard["ProtectedImage.tsx (Canvas + Overlay Guard)"]
```

### Repository Structure

```text
├── public/
│   ├── photos/                  # Protected portrait & desktop cutout assets
│   └── Resume_Shoaib_ahmed.pdf  # Downloadable resume PDF
├── src/
│   ├── app/
│   │   ├── globals.css          # Oak green & cream palette, marquee & scrollbar styles
│   │   ├── layout.tsx           # Root metadata and layout
│   │   ├── page.tsx             # Interactive Desktop OS entry
│   │   └── projects/
│   │       ├── page.tsx         # Dedicated All Projects directory
│   │       └── [slug]/page.tsx  # Statically generated project detail pages
│   ├── components/
│   │   ├── DesktopOS.tsx        # Boot screen, monitor bezel, icons, windows, taskbar
│   │   ├── MorphingNav.tsx      # Persistent top navbar, monitor toggle & mobile drawer
│   │   ├── OSWindow.tsx         # Draggable / minimizable / maximizable window shell
│   │   ├── ProjectActionButtons.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectFilterBar.tsx
│   │   └── ProtectedImage.tsx   # Canvas-based photo protection wrapper
│   ├── data/
│   │   ├── profile.json         # Bio, education, experience, skills, certifications
│   │   └── projects.json        # All project metadata, links, and detail-page copy
│   ├── lib/
│   │   └── data.ts              # Typed data accessors
│   └── types/
│       └── portfolio.ts         # TypeScript interfaces
├── next.config.ts               # Security headers & CSP configuration
└── package.json
```

---

## Updating Content Without Touching Layout Code

All portfolio content lives in two JSON files:

1. **Add or update a project / demo video:** Edit `src/data/projects.json`. To add a demo video link, set `"videoUrl": "https://..."` on the project object—the **Watch Demo** button automatically replaces **Demo coming soon**.
2. **Update bio, internships, skills, or certifications:** Edit `src/data/profile.json`.

---

## Local Development

### Prerequisites
- **Node.js 20+** and **npm**

### Setup & Run

```bash
# 1. Clone the repository
git clone https://github.com/Shoaibahmed-2005/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

### Production Build

```bash
npm run build
npm run start
```

---

## Deployment (Vercel)

This project is pre-configured for zero-config deployment on **Vercel**:
1. Import `Shoaibahmed-2005/portfolio` in the Vercel dashboard.
2. Keep the default **Next.js** framework preset (`npm run build`).
3. Deploy—all routes (`/`, `/projects`, and `/projects/[slug]`) are statically pre-rendered with security headers applied automatically.

---

## Contact

- **Email:** `shoaibahmedsheriff2005@gmail.com`
- **GitHub:** [github.com/Shoaibahmed-2005](https://github.com/Shoaibahmed-2005)
- **LinkedIn:** [linkedin.com/in/shoaib-ahmed-sheriff](https://linkedin.com/in/shoaib-ahmed-sheriff)
- **Hugging Face:** [huggingface.co/Shoaibahmedsheriff](https://huggingface.co/Shoaibahmedsheriff)
