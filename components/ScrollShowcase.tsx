"use client";

import * as React from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

import { PriorisScrollLogo } from "@/components/PriorisLogoMark";

type LayerStage = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  body: string;
  metricsLabel: string;
  metrics: {
    key: string;
    value: string;
    tone?: "default" | "brand" | "destructive";
  }[];
};

const STAGES: readonly LayerStage[] = [
  {
    id: "discover",
    index: "01",
    eyebrow: "LAYER 01 // INNER SIGNAL",
    title: "Unify visibility across every AI surface.",
    body: "Start from the core signal—continuously mapping shadow models, RAG pipelines, MCP tools, agents, and exposed inference keys across cloud and code.",
    metricsLabel: "SURFACE INVENTORY",
    metrics: [
      { key: "LLM Endpoints", value: "148 active" },
      { key: "Agent Workflows", value: "62 tracked" },
      { key: "Vector Stores", value: "39 indexed" },
      { key: "API Credentials", value: "12 flagged", tone: "destructive" },
    ],
  },
  {
    id: "correlate",
    index: "02",
    eyebrow: "LAYER 02 // GRAPH CONTEXT",
    title: "Trace how exposures chain before exploit.",
    body: "Prioris correlates permissions, data stores, and runtime telemetry—revealing the exact paths where weak prompts or over-scoped tokens turn critical.",
    metricsLabel: "EXPOSURE CORRELATION",
    metrics: [
      { key: "Attack Paths", value: "07 linked", tone: "destructive" },
      { key: "Blast Radius", value: "Production RAG" },
      { key: "Policy Drift", value: "03 clusters" },
      { key: "Node Graph", value: "SYNCING", tone: "brand" },
    ],
  },
  {
    id: "prioritize",
    index: "03",
    eyebrow: "LAYER 03 // FULL LOCK-ON",
    title: "One defensible queue. Prioris in action.",
    body: "The full P-node engine locks onto high-impact exposures first—compressing noisy alert floods into ranked, actionable remediation for security teams.",
    metricsLabel: "PRIORITY OUTCOME",
    metrics: [
      { key: "Top Risk Locked", value: "P1 // 04 items", tone: "brand" },
      { key: "Noise Reduced", value: "91.4%" },
      { key: "Mean Triage", value: "< 4 min" },
      { key: "Engine State", value: "PRIORITIZED", tone: "brand" },
    ],
  },
];

export function ScrollShowcase() {
  const headerRef = React.useRef<HTMLDivElement>(null);
  const sectionRef = React.useRef<HTMLDivElement>(null);

  // Sticky scroll progress for the 01 // Exposure Architecture intro band (~1-2 scrolls)
  const { scrollYProgress: headerScroll } = useScroll({
    target: headerRef,
    offset: ["start start", "end end"],
  });
  const smoothHeader = useSpring(headerScroll, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });
  const headerScale = useTransform(smoothHeader, [0, 0.52, 1], [0.95, 1.07, 0.9]);
  const headerY = useTransform(smoothHeader, [0, 0.55, 1], [26, 0, -58]);
  const headerOpacity = useTransform(smoothHeader, [0, 0.72, 1], [1, 1, 0.14]);
  const eyebrowY = useTransform(smoothHeader, [0, 0.55, 1], [40, 0, -84]);
  const subcopyY = useTransform(smoothHeader, [0, 0.55, 1], [18, 0, -34]);
  const headerGridScale = useTransform(smoothHeader, [0, 1], [1, 1.2]);
  const headerGridY = useTransform(smoothHeader, [0, 1], [0, -64]);
  const headerOrbY = useTransform(smoothHeader, [0, 1], [-36, 72]);
  const headerOrbScale = useTransform(smoothHeader, [0, 0.5, 1], [0.88, 1.18, 1.02]);
  const headerLineX = useTransform(smoothHeader, [0, 1], [0, 1]);
  const headerBg = useTransform(
    smoothHeader,
    [0, 0.6, 1],
    ["oklch(0.99 0 0)", "oklch(0.965 0.006 148)", "oklch(0.945 0.01 148)"],
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Smooth spring curve so scroll-driven shade shift, emblem assembly & layer swaps feel silky
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  // Deeper, refined tonal background shade shift across the scroll (stays light & crisp)
  const bgColor = useTransform(
    smoothProgress,
    [0, 0.33, 0.68, 1],
    [
      "oklch(0.985 0.002 148)",
      "oklch(0.952 0.008 148)",
      "oklch(0.922 0.013 148)",
      "oklch(0.898 0.018 148)",
    ],
  );
  const stageGridScale = useTransform(smoothProgress, [0, 1], [1, 1.16]);
  const stageGridY = useTransform(smoothProgress, [0, 1], [16, -28]);
  const stageOrbScale = useTransform(smoothProgress, [0, 0.5, 1], [0.9, 1.22, 1.08]);

  // Side columns cycle through Stages 1 -> 2 -> 3, then HOLD steady on Stage 3 during Stage 4
  const stage1Opacity = useTransform(smoothProgress, [0, 0.19, 0.28], [1, 1, 0]);
  const stage1Y = useTransform(smoothProgress, [0, 0.19, 0.28], [0, 0, -22]);

  const stage2Opacity = useTransform(
    smoothProgress,
    [0.24, 0.33, 0.48, 0.56],
    [0, 1, 1, 0],
  );
  const stage2Y = useTransform(
    smoothProgress,
    [0.24, 0.33, 0.48, 0.56],
    [22, 0, 0, -22],
  );

  // Stage 3 stays visible through the end while ONLY the middle column swaps to "Cortex Engine is live"
  const stage3Opacity = useTransform(smoothProgress, [0.51, 0.6, 1], [0, 1, 1]);
  const stage3Y = useTransform(smoothProgress, [0.51, 0.6, 1], [22, 0, 0]);

  const stageStyles = [
    { opacity: stage1Opacity, y: stage1Y },
    { opacity: stage2Opacity, y: stage2Y },
    { opacity: stage3Opacity, y: stage3Y },
  ];

  // Center logo finishes assembling by 0.68, holds briefly, then smoothly exits as "Cortex Engine is live" enters
  const logoProgress = useTransform(smoothProgress, [0, 0.66], [0, 1]);
  const logoExitOpacity = useTransform(smoothProgress, [0.74, 0.84], [1, 0]);
  const logoExitScale = useTransform(smoothProgress, [0.74, 0.84], [1, 0.9]);
  const logoExitY = useTransform(smoothProgress, [0.74, 0.84], [0, -16]);

  // 4th phase (middle cell only): "Cortex Engine is live" over the persistent grid
  const liveOpacity = useTransform(smoothProgress, [0.8, 0.91, 1], [0, 1, 1]);
  const liveY = useTransform(smoothProgress, [0.8, 0.91, 1], [20, 0, 0]);
  const liveScale = useTransform(smoothProgress, [0.8, 0.91, 1], [0.95, 1, 1]);

  // Progress bar along the top architectural divider of the pinned stage
  const progressScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <section id="platform" className="relative w-full bg-background">
      {/* Section Header Layer — full-height pinned band with tight top spacing (zero gap above or below) */}
      <div
        ref={headerRef}
        className="relative h-[135vh] w-full border-b border-border bg-background"
      >
        <motion.div
          style={{ backgroundColor: headerBg }}
          className="sticky top-20 flex h-[calc(100vh-5rem)] w-full flex-col items-center justify-start overflow-hidden px-6 pt-16 text-center sm:pt-20 md:px-10 md:pt-24"
        >
          {/* Background depth plane: drifting radial brand aura (zero GPU blur cost) */}
          <motion.div
            aria-hidden="true"
            style={{ y: headerOrbY, scale: headerOrbScale }}
            className="pointer-events-none absolute top-1/3 size-[520px] -translate-y-1/2 rounded-full will-change-transform md:size-[700px]"
            initial={false}
          >
            <div
              className="size-full rounded-full"
              style={{
                background:
                  "radial-gradient(circle, color-mix(in oklch, var(--brand) 22%, transparent) 0%, color-mix(in oklch, var(--brand) 6%, transparent) 45%, transparent 72%)",
              }}
            />
          </motion.div>

          {/* Mid depth plane: zooming architectural blueprint grid */}
          <motion.div
            aria-hidden="true"
            style={{ scale: headerGridScale, y: headerGridY }}
            className="pointer-events-none absolute inset-0 bg-line-grid opacity-80 [mask-image:radial-gradient(ellipse_66%_68%_at_50%_42%,black_30%,transparent_100%)] will-change-transform"
          />

          {/* Floating depth crosshairs */}
          <motion.span
            aria-hidden="true"
            style={{ y: eyebrowY }}
            className="pointer-events-none absolute left-8 top-12 font-mono text-xs text-muted-foreground/50 md:left-16"
          >
            +
          </motion.span>
          <motion.span
            aria-hidden="true"
            style={{ y: subcopyY }}
            className="pointer-events-none absolute right-8 top-24 font-mono text-xs text-muted-foreground/50 md:right-16"
          >
            +
          </motion.span>

          <motion.div
            style={{
              scale: headerScale,
              y: headerY,
              opacity: headerOpacity,
            }}
            className="relative z-10 mx-auto max-w-4xl will-change-transform"
          >
            <motion.p
              style={{ y: eyebrowY }}
              className="font-mono text-xs font-medium uppercase tracking-[0.26em] text-muted-foreground will-change-transform"
            >
              01 // Exposure Architecture
            </motion.p>
            <h2 className="mt-5 font-serif text-4xl font-bold leading-[1.18] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Exposure management
              <br />
              for the{" "}
              <span className="mt-1 inline-block rounded-sm bg-brand px-3.5 py-0.5 leading-[1.08] text-brand-foreground shadow-[0_14px_38px_-10px_color-mix(in_oklch,var(--brand)_60%,transparent)]">
                AI era
              </span>
            </h2>
            <motion.p
              style={{ y: subcopyY }}
              className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base will-change-transform"
            >
              Scroll through the three layers below to watch Prioris assemble
              from the inner priority signal into full attack-surface lock-on.
            </motion.p>
          </motion.div>

          {/* Subtle bottom scroll cue & progress hairline */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground/80"
          >
            Scroll to enter layers ↓
          </span>
          <div className="absolute inset-x-0 bottom-0 h-px bg-border">
            <motion.div
              style={{ scaleX: headerLineX, transformOrigin: "left center" }}
              className="h-[2px] w-full -translate-y-px bg-brand"
            />
          </div>
        </motion.div>
      </div>

      {/* Pinned Scroll-Driven Multi-Layer Stage (4 beats across 360vh) */}
      <div ref={sectionRef} className="relative h-[360vh] w-full">
        <motion.div
          style={{ backgroundColor: bgColor }}
          className="sticky top-20 flex h-[calc(100vh-5rem)] w-full flex-col border-b border-border"
        >
          {/* Hairline horizontal progress indicator */}
          <div className="relative h-px w-full bg-border">
            <motion.div
              style={{ scaleX: progressScaleX, transformOrigin: "left center" }}
              className="absolute inset-y-0 left-0 h-[2px] w-full -translate-y-px bg-brand"
            />
          </div>

          {/* 3-Column Layered Grid with intentional diagonal stagger (upper-left -> mid-low center -> lower-right) */}
          <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 lg:grid-cols-[1fr_minmax(340px,0.95fr)_1fr]">
            {/* Left Layer: Upper-aligned narrative content */}
            <div className="relative flex items-start border-b border-border px-6 pt-10 pb-8 md:px-10 lg:border-b-0 lg:border-r lg:pt-16 lg:pb-10">
              <div className="relative min-h-[215px] w-full">
                {STAGES.map((stage, idx) => (
                  <motion.div
                    key={stage.id}
                    style={stageStyles[idx]}
                    className="absolute inset-0 flex flex-col justify-start"
                  >
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                      {stage.eyebrow}
                    </span>
                    <h3 className="mt-4 font-serif text-2xl font-bold leading-snug tracking-tight text-foreground sm:text-3xl">
                      {stage.title}
                    </h3>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {stage.body}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Center Layer: Mid-lower blueprint grid cell (Logo builds -> exits -> "Cortex Engine is live" appears) */}
            <div className="relative flex flex-col items-center justify-center overflow-hidden border-b border-border px-6 py-10 lg:border-b-0 lg:border-r lg:pt-20 lg:pb-10">
              {/* Persistent noticeable grid exclusively inside the center layer with parallax zoom */}
              <motion.div
                aria-hidden="true"
                style={{ scale: stageGridScale, y: stageGridY }}
                className="pointer-events-none absolute inset-0 bg-line-grid [mask-image:radial-gradient(ellipse_82%_82%_at_50%_50%,black_44%,transparent_100%)] will-change-transform"
              />

              {/* Subtle layer registration ticks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-4 font-mono text-[10px] tracking-widest text-muted-foreground/80"
              >
                + NODE_LOCK
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-4 font-mono text-[10px] tracking-widest text-muted-foreground/80"
              >
                SCROLL ↓
              </span>

              <motion.div
                aria-hidden="true"
                style={{ scale: stageOrbScale }}
                className="pointer-events-none absolute size-64 rounded-full sm:size-80 will-change-transform"
              >
                <div
                  className="size-full rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, color-mix(in oklch, var(--brand) 26%, transparent) 0%, color-mix(in oklch, var(--brand) 8%, transparent) 48%, transparent 72%)",
                  }}
                />
              </motion.div>

              {/* Assembling Prioris Emblem (fades out cleanly before beat 4) */}
              <motion.div
                style={{
                  opacity: logoExitOpacity,
                  scale: logoExitScale,
                  y: logoExitY,
                }}
                className="relative z-10 flex flex-col items-center justify-center"
              >
                <PriorisScrollLogo progress={logoProgress} />
              </motion.div>

              {/* Beat 4: ONLY middle cell swaps to "Cortex Engine is live" over the persistent grid */}
              <motion.div
                style={{
                  opacity: liveOpacity,
                  y: liveY,
                  scale: liveScale,
                }}
                className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-subtle px-3.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-foreground backdrop-blur-sm">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-brand" />
                  </span>
                  STATUS // LIVE
                </div>

                <h3 className="mt-5 font-serif text-3xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-4xl">
                  Cortex Engine
                  <span className="mt-2 block">
                    <span className="inline-block rounded-sm bg-brand px-3 py-0.5 text-brand-foreground">
                      is live.
                    </span>
                  </span>
                </h3>

                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  Continuous Discovery Active
                </p>
              </motion.div>
            </div>

            {/* Right Layer: Lower-aligned telemetry panel (anchored to the bottom step of the diagonal) */}
            <div className="relative flex items-end px-6 pt-8 pb-10 md:px-10 lg:pt-10 lg:pb-16">
              <div className="relative min-h-[245px] w-full">
                {STAGES.map((stage, idx) => (
                  <motion.div
                    key={stage.id}
                    style={stageStyles[idx]}
                    className="absolute inset-0 flex flex-col justify-end"
                  >
                    <div className="w-full border border-border bg-card shadow-token">
                      {/* Card header bar */}
                      <div className="flex items-center justify-between border-b border-border bg-muted/60 px-4 py-2.5">
                        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                          {stage.metricsLabel}
                        </span>
                        <span className="font-mono text-[10px] font-medium tabular-nums text-foreground">
                          {stage.index} / 03
                        </span>
                      </div>

                      {/* Hairline-separated data rows */}
                      <div className="divide-y divide-border">
                        {stage.metrics.map((metric) => (
                          <div
                            key={metric.key}
                            className="flex items-center justify-between gap-4 px-4 py-3"
                          >
                            <span className="text-sm text-muted-foreground">
                              {metric.key}
                            </span>
                            <span
                              className={
                                metric.tone === "destructive"
                                  ? "rounded-sm bg-destructive/10 px-2 py-0.5 font-mono text-xs font-medium text-destructive"
                                  : metric.tone === "brand"
                                    ? "rounded-sm border border-brand-border bg-brand-subtle px-2 py-0.5 font-mono text-xs font-medium text-foreground"
                                    : "font-mono text-xs font-medium tabular-nums text-foreground"
                              }
                            >
                              {metric.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Architectural Layer Strip */}
          <div className="grid grid-cols-2 border-t border-border bg-background/90 sm:grid-cols-4">
            {STAGES.map((stage) => (
              <div
                key={stage.id}
                className="border-r border-border px-4 py-3 text-center sm:text-left md:px-6"
              >
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  {stage.index} //{" "}
                  <span className="text-foreground">{stage.id}</span>
                </span>
              </div>
            ))}
            <div className="px-4 py-3 text-center sm:text-left md:px-6">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                <span className="size-1.5 rounded-full bg-brand" />
                04 // <span className="text-foreground">engine live</span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
