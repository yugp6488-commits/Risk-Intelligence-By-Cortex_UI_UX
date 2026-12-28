"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ArrowDown, RotateCcw } from "lucide-react";

import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { PriorisHeroLogo } from "@/components/PriorisLogoMark";
import { ScrollShowcase } from "@/components/ScrollShowcase";
import { DashboardShowcase } from "@/components/DashboardShowcase";
import { CortexBotSection } from "@/components/CortexBotSection";
import { ThreatMarqueeSection } from "@/components/ThreatMarqueeSection";
import { TechStackSection } from "@/components/TechStackSection";

export default function HomePage() {
  const [loaderKey, setLoaderKey] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(true);

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setIsLoading(true);
    setLoaderKey((prev) => prev + 1);
  };

  return (
    <main className="relative min-h-screen bg-background">
      {/* Separate edge-aligned upper navbar */}
      <Navbar />

      {/* Hero Layer: Compact height | Left = Editorial Text | Right = Glowing Prioris Logo + Passing Signal Lines */}
      <section className="relative z-10 border-b border-border pt-20">
        <div className="mx-auto grid min-h-[500px] w-full max-w-[1440px] grid-cols-1 lg:min-h-[580px] lg:grid-cols-2">
          {/* Left side: Vertically centered editorial copy */}
          <div className="flex flex-col items-start justify-center border-b border-border px-6 py-12 text-left md:px-10 lg:border-b-0 lg:border-r lg:pr-14 lg:py-14">
            <h1 className="max-w-xl font-serif text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl xl:text-6xl">
              Prioritize every AI-driven exposure before it compounds.
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
              Continuous discovery, telemetry scoring, and automated lock-on
              across your models, agents, and inference infrastructure.
            </p>

            <a
              href="#platform"
              className="mt-7 inline-flex items-center gap-2.5 rounded-md border border-border bg-card px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-foreground transition-colors hover:border-brand hover:bg-brand-subtle shadow-token"
            >
              <span>Explore Exposure Layers</span>
              <ArrowDown className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Right side: Glowing Prioris Logo on crisp grid with animated passing signal lines */}
          <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden px-6 py-10 sm:min-h-[430px] lg:min-h-full lg:px-10">
            {/* Noticeable architectural blueprint grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-line-grid"
            />

            {/* Soft edge vignette framing the grid without hiding the lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_74%_at_50%_50%,transparent_48%,var(--background)_100%)]"
            />

            {/* Crisp reticle hairlines intersecting behind the P-node mark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-border"
            />

            {/* Live Horizontal Signal Lines Passing Through the Logo */}
            {[
              { top: "32%", duration: 3.6, delay: 0 },
              { top: "50%", duration: 2.9, delay: 1.1 },
              { top: "67%", duration: 4.2, delay: 0.6 },
            ].map((line, i) => (
              <motion.div
                key={`h-beam-${i}`}
                aria-hidden="true"
                style={{ top: line.top }}
                className="pointer-events-none absolute left-0 z-20 h-[1.5px] w-44 bg-gradient-to-r from-transparent via-brand to-transparent opacity-85"
                initial={{ x: "-180px", opacity: 0 }}
                animate={{
                  x: ["-180px", "760px"],
                  opacity: [0, 0.9, 0.9, 0],
                }}
                transition={{
                  duration: line.duration,
                  delay: line.delay,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            ))}

            {/* Live Vertical Scan Lines Passing Through the Logo */}
            {[
              { left: "40%", duration: 4.1, delay: 0.4 },
              { left: "60%", duration: 3.4, delay: 1.7 },
            ].map((line, i) => (
              <motion.div
                key={`v-beam-${i}`}
                aria-hidden="true"
                style={{ left: line.left }}
                className="pointer-events-none absolute top-0 z-20 h-40 w-[1.5px] bg-gradient-to-b from-transparent via-brand to-transparent opacity-75"
                initial={{ y: "-170px", opacity: 0 }}
                animate={{
                  y: ["-170px", "640px"],
                  opacity: [0, 0.85, 0.85, 0],
                }}
                transition={{
                  duration: line.duration,
                  delay: line.delay,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            ))}

            {/* Subtle diagonal shimmer ray aligned with the angled priority bars */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-[-20%] left-0 z-20 w-24 -rotate-[26deg] bg-gradient-to-r from-transparent via-brand/25 to-transparent blur-md"
              initial={{ x: "-180px" }}
              animate={{ x: ["-180px", "820px"] }}
              transition={{
                duration: 4.8,
                delay: 0.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Corner registration marks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-5 top-5 size-4 border-l-2 border-t-2 border-foreground/30"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-5 size-4 border-r-2 border-t-2 border-foreground/30"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 left-5 size-4 border-b-2 border-l-2 border-foreground/30"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 right-5 size-4 border-b-2 border-r-2 border-foreground/30"
            />

            {/* Subtle grid metadata stamps */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-5 bottom-5 pl-6 font-mono text-[10px] tracking-[0.2em] text-muted-foreground"
            >
              GRID // 32PX
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-5 pr-6 font-mono text-[10px] tracking-[0.2em] text-muted-foreground"
            >
              PRIORIS.NODE
            </span>

            {/* Glowing Prioris P-node emblem integrated on the right grid */}
            <PriorisHeroLogo glow className="relative z-10" />
          </div>
        </div>
      </section>

      {/* Scroll-driven layered exposure section with inner 3-bar -> full P emblem */}
      <ScrollShowcase />

      {/* Client Dashboard Showcase Layer — distinct obsidian band with grid & scroll-synced accordion */}
      <DashboardShowcase />

      {/* Cortex Bot Guide Layer — interactive prompt console & animated prioritization answers */}
      <CortexBotSection />

      {/* Threat Marquee Layer — 4 counter-scrolling red exposure rows + centered Prioris filter */}
      <ThreatMarqueeSection />

      {/* Tech Stack Layer — light-green shade, fine 18px grid, star-pattern orbit & 3 rolling stack bars */}
      <TechStackSection />

      {/* Minimal Architectural Footer */}
      <footer className="border-b border-border bg-background px-6 py-8 md:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 sm:flex-row">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            PRIORIS by Cortex — AI Exposure Intelligence
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            Dashboard access provisioned on service request
          </span>
        </div>
      </footer>

      {/* Replay Loader control */}
      <button
        type="button"
        onClick={handleReplay}
        className="fixed bottom-5 right-5 z-30 inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 font-mono text-xs text-muted-foreground transition-colors hover:border-brand hover:text-foreground shadow-token"
      >
        <RotateCcw className="size-3.5" aria-hidden="true" />
        Replay Loader
      </button>

      {/* GSAP + WebGL Loading Screen */}
      {isLoading && (
        <LoadingScreen
          key={loaderKey}
          onComplete={() => setIsLoading(false)}
        />
      )}
    </main>
  );
}
