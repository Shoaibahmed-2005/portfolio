import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shoaib Ahmed Sheriff — Portfolio",
  description:
    "Portfolio of Shoaib Ahmed Sheriff — B.Tech AI & Data Science student building AI systems, cloud workflows, and full-stack software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
