"use client";

import * as React from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  AnimatePresence,
} from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Layers,
  Radar,
  ShieldCheck,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  DashboardMockup,
  type DashboardTabId,
} from "@/components/DashboardMockup";

type Capability = {
  id: DashboardTabId;
  title: string;
  badge?: string;
  icon: React.ComponentType<{ className?: string }>;
  points: {
    heading: string;
    description: string;
  }[];
};

const CAPABILITIES: readonly Capability[] = [
  {
    id: "pentesting",
    title: "Continuous AI Pentesting",
    badge: "NEW",
    icon: Layers,
    points: [
      {
        heading: "Full-Surface Coverage",
        description:
          "Target Graph dynamically scales AI testing across your entire surface, adapting to changes and keeping shadow AI, forgotten assets, and blind spots in scope.",
      },
      {
        heading: "Cross-Asset Attack Chains",
        description:
          "Specialized AI agents chain exposures across apps, APIs, cloud, and AI services, uncovering deeper flaws deterministic tests aren't built to catch.",
      },
      {
        heading: "Efficiency Through Context",
        description:
          "Exposure context aims AI agents at the right assets and the right depth, covering your whole surface at a fraction of manual pentest overhead.",
      },
    ],
  },
  {
    id: "validation",
    title: "Adversarial Exposure Validation",
    icon: ShieldCheck,
    points: [
      {
        heading: "Live Exploit Verification",
        description:
          "Safely tests whether exposed MCP routes, prompts, and over-scoped tokens are genuinely exploitable in runtime conditions.",
      },
      {
        heading: "Zero-Noise Proof Trails",
        description:
          "Every validated exposure ships with reproducible evidence bundles—eliminating speculative alerts and endless triage loops.",
      },
      {
        heading: "Continuous Drift Checks",
        description:
          "Re-runs validation automatically whenever prompts, model weights, or IAM policies shift across production.",
      },
    ],
  },
  {
    id: "surface",
    title: "Attack Surface Management",
    icon: Radar,
    points: [
      {
        heading: "Shadow AI Discovery",
        description:
          "Automatically uncovers unregistered LLM endpoints, embedded agents, and third-party model wrappers across your organization.",
      },
      {
        heading: "Credential & Token Hygiene",
        description:
          "Detects leaked inference keys, stale service accounts, and unauthenticated endpoints before attackers do.",
      },
      {
        heading: "Unified Asset Graph",
        description:
          "One live inventory spanning cloud infrastructure, code repositories, vector stores, and production inference clusters.",
      },
    ],
  },
];

export function DashboardShowcase() {
  const sectionRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const manualOverrideRef = React.useRef(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Sync accordion & dashboard preview as the user scrolls through the pinned layer
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (manualOverrideRef.current) return;
    if (latest < 0.34) {
      setActiveIndex(0);
    } else if (latest < 0.68) {
      setActiveIndex(1);
    } else {
      setActiveIndex(2);
    }
  });

  // Subtle background shade shift for this distinct showcase band
  const progressBarScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const handleSelect = (idx: number) => {
    manualOverrideRef.current = true;
    setActiveIndex(idx);
    // Re-enable scroll sync shortly after user finishes clicking
    window.setTimeout(() => {
      manualOverrideRef.current = false;
    }, 1200);
  };

  const handleNext = () => {
    handleSelect((activeIndex + 1) % CAPABILITIES.length);
  };

  const activeCapability = CAPABILITIES[activeIndex]!;

  return (
    <section
      id="solutions"
      ref={sectionRef}
      className="dark relative h-[240vh] w-full border-t border-b border-border bg-background text-foreground"
    >
      {/* Subtle architectural grid backdrop on the outer dark margin frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-line-grid-subtle opacity-80"
      />

      {/* Sticky Showcase Layer */}
      <div className="sticky top-20 flex h-[calc(100vh-5rem)] w-full flex-col">
        {/* Top starting outline bar with progress line */}
        <div className="relative flex items-center justify-between border-b border-border bg-card/85 px-6 py-2.5 backdrop-blur-sm md:px-10">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              02 // Client Dashboard Showcase
            </span>
            <span className="hidden rounded-sm border border-brand-border bg-brand-subtle px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider text-brand sm:inline-block">
              Unlocked on Service Request
            </span>
          </div>
          <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
            0{activeIndex + 1} / 0{CAPABILITIES.length}
          </span>
          <motion.div
            style={{ scaleX: progressBarScaleX, transformOrigin: "left center" }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-brand"
          />
        </div>

        {/* Main 2-Column Split: Left Feature Accordion | Right Dashboard Preview on Dark Brand Grid */}
        <div className="relative mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 overflow-hidden border-x border-border bg-card shadow-token lg:grid-cols-[0.92fr_1.08fr]">
          {/* Left Column: Interactive & Scroll-Synced Feature Accordion */}
          <div className="flex flex-col border-b border-border bg-card lg:border-b-0 lg:border-r">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              const isOpen = idx === activeIndex;

              return (
                <div
                  key={cap.id}
                  className={cn(
                    "border-b border-border last:border-b-0 transition-colors",
                    isOpen
                      ? "flex-1 bg-card"
                      : "bg-background/60 hover:bg-muted/70",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => handleSelect(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left md:px-8"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "font-serif font-bold tracking-tight transition-colors",
                          isOpen
                            ? "text-2xl text-foreground md:text-[28px]"
                            : "text-lg text-foreground/85 md:text-xl",
                        )}
                      >
                        {cap.title}
                      </span>
                      {cap.badge && (
                        <span className="rounded-sm bg-brand px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-brand-foreground">
                          {cap.badge}
                        </span>
                      )}
                    </div>

                    {isOpen ? (
                      <Icon
                        className="size-5 shrink-0 text-foreground/80"
                        aria-hidden="true"
                      />
                    ) : (
                      <ChevronDown
                        className="size-4 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-5 px-6 pb-7 md:px-8">
                          {cap.points.map((point) => (
                            <div key={point.heading}>
                              <h4 className="flex items-center gap-2.5 font-sans text-sm font-semibold text-foreground md:text-[15px]">
                                <span
                                  aria-hidden="true"
                                  className="size-1.5 shrink-0 bg-brand"
                                />
                                {point.heading}
                              </h4>
                              <p className="mt-1.5 pl-4 text-sm leading-relaxed text-muted-foreground">
                                {point.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Column: Dark Emerald-Tinted Grid Frame + Replaceable Dark Dashboard Preview */}
          <div className="relative flex items-center overflow-hidden bg-background px-5 py-8 sm:px-8 lg:pl-10 lg:pr-6">
            {/* Subtle brand emerald glow wash layered over the dark grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_85%_at_75%_25%,color-mix(in_oklch,var(--brand)_18%,transparent)_0%,transparent_72%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-line-grid opacity-90"
            />

            {/* Hairline frame registration marks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-4 size-3 border-l border-t border-brand-border"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground"
            >
              DASHBOARD // {activeCapability.id.toUpperCase()}
            </span>

            {/* Replaceable Dashboard Preview Frame */}
            <motion.div
              className="relative z-10 w-full rounded-xl ring-1 ring-brand-border/60"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <DashboardMockup activeTab={activeCapability.id} />
            </motion.div>

            {/* Bottom-right next feature action tile */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next dashboard feature"
              className="absolute bottom-0 right-0 z-20 flex size-14 cursor-pointer items-center justify-center border-l border-t border-brand-border bg-brand text-brand-foreground transition-opacity hover:opacity-90"
            >
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom closing outline bar */}
        <div className="flex items-center justify-between border-t border-border bg-card/85 px-6 py-2.5 backdrop-blur-sm md:px-10">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Interactive Preview — Replaceable via{" "}
            <span className="text-foreground">DashboardMockup.tsx</span>
          </span>
          <a
            href="#launch"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-brand transition-opacity hover:opacity-80"
          >
            <span>Request Access</span>
            <ArrowRight className="size-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
