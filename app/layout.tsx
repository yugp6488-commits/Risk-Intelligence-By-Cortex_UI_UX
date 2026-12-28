import type { Metadata } from "next";
import { Geist, Geist_Mono, Zilla_Slab } from "next/font/google";

import { cn } from "@/lib/utils";
import { SpreadCursor } from "@/components/SpreadCursor";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const zillaSlab = Zilla_Slab({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-zilla-slab",
});

export const metadata: Metadata = {
  title: "Prioris — Cortex AI Exposure Intelligence",
  description:
    "Discover and prioritize AI-driven exposures across models, agents, and infrastructure with Prioris by Cortex.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        geist.variable,
        geistMono.variable,
        zillaSlab.variable,
      )}
    >
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <SpreadCursor />
        {children}
      </body>
    </html>
  );
}
