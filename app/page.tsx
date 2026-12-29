"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ArrowDown, RotateCcw } from "lucide-react";

import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { PriorisHeroLogo } from "@/components/PriorisLogoMark";
import { ScrollShowcase } from "@/components/ScrollShowcase";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { DashboardShowcase } from "@/components/DashboardShowcase";
import { CortexBotSection } from "@/components/CortexBotSection";
import { ThreatMarqueeSection } from "@/components/ThreatMarqueeSection";
import ClientFeedback from "@/components/ui/testimonial";
import { TechStackSection } from "@/components/TechStackSection";
import { PriorisFaqSection } from "@/components/PriorisFaqSection";
import { PriorisFooter } from "@/components/PriorisFooter";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export default function HomePage() {
  const [loaderKey, setLoaderKey] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(true);
  const [heroRevealed, setHeroRevealed] = React.useState(false);

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setHeroRevealed(false);
    setIsLoading(true);
    setLoaderKey((prev) => prev + 1);
  };

  return (
    <main id="top" className="relative min-h-screen bg-background">
      {/* Separate edge-aligned upper navbar (choreographs in as the loader curtain lifts) */}
      <Navbar revealed={heroRevealed} />

      {/* Hero Layer: Compact height | Left = Editorial Text | Right = Glowing Prioris Logo + Passing Signal Lines */}
      <section className="relative z-10 border-b border-border pt-20">
        <div className="mx-auto grid min-h-[500px] w-full max-w-[1440px] grid-cols-1 lg:min-h-[580px] lg:grid-cols-2">
          {/* Left side: Masked line-by-line typography reveal synced to the scroll-to-enter curtain lift */}
          <div className="flex flex-col items-start justify-center border-b border-border px-6 py-12 text-left md:px-10 lg:border-b-0 lg:border-r lg:pr-14 lg:py-14">
            <h1 className="max-w-xl font-serif text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl xl:text-6xl">
              <span className="block overflow-hidden pb-0.5">
                <motion.span
                  className="block will-change-transform"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={
                    heroRevealed
                      ? { y: "0%", opacity: 1 }
                      : { y: "110%", opacity: 0 }
                  }
                  transition={{
                    duration: 0.72,
                    delay: 0.05,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  Prioritize every
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block will-change-transform"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={
                    heroRevealed
                      ? { y: "0%", opacity: 1 }
                      : { y: "110%", opacity: 0 }
                  }
                  transition={{
                    duration: 0.72,
                    delay: 0.14,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  <span className="relative inline-block">
                    AI-driven
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={heroRevealed ? { scaleX: 1 } : { scaleX: 0 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.48,
                        ease: EASE_EDITORIAL,
                      }}
                      className="absolute inset-x-0 bottom-0.5 h-[4px] origin-left rounded-full bg-brand"
                    />
                  </span>{" "}
                  exposure
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-0.5">
                <motion.span
                  className="block will-change-transform"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={
                    heroRevealed
                      ? { y: "0%", opacity: 1 }
                      : { y: "110%", opacity: 0 }
                  }
                  transition={{
                    duration: 0.72,
                    delay: 0.23,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  before it compounds.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={
                heroRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
              }
              transition={{
                duration: 0.68,
                delay: 0.34,
                ease: EASE_EDITORIAL,
              }}
              className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg will-change-transform"
            >
              Continuous discovery, telemetry scoring, and automated lock-on
              across your models, agents, and inference infrastructure.
            </motion.p>

            <motion.a
              href="#platform"
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={
                heroRevealed
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 14, scale: 0.96 }
              }
              transition={{
                duration: 0.6,
                delay: 0.46,
                ease: EASE_EDITORIAL,
              }}
              className="mt-7 inline-flex items-center gap-2.5 rounded-md border border-border bg-card px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-foreground transition-colors hover:border-brand hover:bg-brand-subtle shadow-token will-change-transform"
            >
              <span>Explore Exposure Layers</span>
              <ArrowDown className="size-3.5" aria-hidden="true" />
            </motion.a>
          </div>

          {/* Right side: Glowing Prioris Logo on crisp grid with animated passing signal lines */}
          <motion.div
            initial={{ opacity: 0.35, scale: 1.035 }}
            animate={
              heroRevealed
                ? { opacity: 1, scale: 1 }
                : { opacity: 0.35, scale: 1.035 }
            }
            transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
            className="relative flex min-h-[380px] items-center justify-center overflow-hidden px-6 py-10 sm:min-h-[430px] lg:min-h-full lg:px-10 will-change-transform"
          >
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
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={heroRevealed ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.12,
                ease: EASE_EDITORIAL,
              }}
              className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 origin-center bg-border"
            />
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              animate={heroRevealed ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.12,
                ease: EASE_EDITORIAL,
              }}
              className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 origin-center bg-border"
            />

            {/* Live passing signal lines start once the user enters the landing page (keeps loader silky 60fps) */}
            {heroRevealed && (
              <>
                {[
                  { top: "32%", duration: 3.6, delay: 0.2 },
                  { top: "50%", duration: 2.9, delay: 1.2 },
                  { top: "67%", duration: 4.2, delay: 0.7 },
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

                {[
                  { left: "40%", duration: 4.1, delay: 0.5 },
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

                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-[-20%] left-0 z-20 w-24 -rotate-[26deg] bg-gradient-to-r from-transparent via-brand/18 to-transparent will-change-transform"
                  initial={{ x: "-180px" }}
                  animate={{ x: ["-180px", "820px"] }}
                  transition={{
                    duration: 4.8,
                    delay: 0.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </>
            )}

            {/* Corner registration marks */}
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, x: -8, y: -8 }}
              animate={
                heroRevealed
                  ? { opacity: 1, x: 0, y: 0 }
                  : { opacity: 0, x: -8, y: -8 }
              }
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_EDITORIAL }}
              className="pointer-events-none absolute left-5 top-5 size-4 border-l-2 border-t-2 border-foreground/30"
            />
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, x: 8, y: -8 }}
              animate={
                heroRevealed
                  ? { opacity: 1, x: 0, y: 0 }
                  : { opacity: 0, x: 8, y: -8 }
              }
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_EDITORIAL }}
              className="pointer-events-none absolute right-5 top-5 size-4 border-r-2 border-t-2 border-foreground/30"
            />
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, x: -8, y: 8 }}
              animate={
                heroRevealed
                  ? { opacity: 1, x: 0, y: 0 }
                  : { opacity: 0, x: -8, y: 8 }
              }
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_EDITORIAL }}
              className="pointer-events-none absolute bottom-5 left-5 size-4 border-b-2 border-l-2 border-foreground/30"
            />
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, x: 8, y: 8 }}
              animate={
                heroRevealed
                  ? { opacity: 1, x: 0, y: 0 }
                  : { opacity: 0, x: 8, y: 8 }
              }
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_EDITORIAL }}
              className="pointer-events-none absolute bottom-5 right-5 size-4 border-b-2 border-r-2 border-foreground/30"
            />

            {/* Subtle grid metadata stamps */}
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={heroRevealed ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="pointer-events-none absolute left-5 bottom-5 pl-6 font-mono text-[10px] tracking-[0.2em] text-muted-foreground"
            >
              GRID // 32PX
            </motion.span>
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={heroRevealed ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="pointer-events-none absolute right-5 top-5 pr-6 font-mono text-[10px] tracking-[0.2em] text-muted-foreground"
            >
              PRIORIS.NODE
            </motion.span>

            {/* Glowing Prioris P-node emblem draws live right as the user enters */}
            {heroRevealed && (
              <PriorisHeroLogo
                key={`hero-logo-${loaderKey}`}
                glow
                className="relative z-10"
              />
            )}
          </motion.div>
        </div>
      </section>

      {/* Scroll-driven layered exposure section with inner 3-bar -> full P emblem */}
      <ScrollShowcase />

      {/* What Prioris Solves — endpoints, exposed routes, pipeline leaks, drift & Cortex backend safeguards */}
      <CapabilitiesSection />

      {/* Client Dashboard Showcase Layer — distinct obsidian band with grid & scroll-synced accordion */}
      <DashboardShowcase />

      {/* Cortex Bot Guide Layer — interactive prompt console & animated prioritization answers */}
      <CortexBotSection />

      {/* Threat Marquee Layer — 4 counter-scrolling red exposure rows + centered Prioris filter */}
      <ThreatMarqueeSection />

      {/* Industry Signals Bento — counter-scrolling real AI exploit reports + static PHP-CGI headline */}
      <ClientFeedback />

      {/* Tech Stack Layer — light-green shade, fine 18px grid, star-pattern orbit & 3 rolling stack bars */}
      <TechStackSection />

      {/* Slit Type FAQ Layer — ink-flood ruled accordion with search, category chips & ticker */}
      <PriorisFaqSection />

      {/* Closing Ticket Stub Footer — obsidian dark + half-cropped dot-pattern Prioris wordmark */}
      <PriorisFooter />

      {/* Replay Loader control */}
      <motion.button
        type="button"
        onClick={handleReplay}
        initial={{ opacity: 0, y: 12 }}
        animate={heroRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.5, delay: 0.6, ease: EASE_EDITORIAL }}
        className="fixed bottom-5 right-5 z-30 inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 font-mono text-xs text-muted-foreground transition-colors hover:border-brand hover:text-foreground shadow-token"
      >
        <RotateCcw className="size-3.5" aria-hidden="true" />
        Replay Loader
      </motion.button>

      {/* GSAP + WebGL Loading Screen (scroll to enter triggers landing page choreography) */}
      {isLoading && (
        <LoadingScreen
          key={loaderKey}
          onExitStart={() => setHeroRevealed(true)}
          onComplete={() => {
            setHeroRevealed(true);
            setIsLoading(false);
          }}
        />
      )}
    </main>
  );
}
