"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Database,
  FileCheck2,
  GitPullRequest,
  GlobeLock,
  KeyRound,
  ListChecks,
  Radar,
  Shield,
} from "lucide-react";

import { cn } from "@/lib/utils";

type CapabilityCategory = "all" | "discovery" | "pipelines" | "governance";

type CapabilityItem = {
  index: string;
  category: Exclude<CapabilityCategory, "all">;
  title: string;
  problem: string;
  solution: string;
  tag: string;
  icon: React.ComponentType<{ className?: string }>;
};

const CATEGORIES: { id: CapabilityCategory; label: string }[] = [
  { id: "all", label: "All Capabilities" },
  { id: "discovery", label: "Discovery & Risk" },
  { id: "pipelines", label: "Pipelines & Access" },
  { id: "governance", label: "Governance & AI" },
];

const CAPABILITIES: readonly CapabilityItem[] = [
  {
    index: "01",
    category: "discovery",
    title: "Endpoint Discovery & Scanning",
    problem: "Hidden APIs and shadow AI routes slip past manual inventories.",
    solution:
      "Continuously maps endpoints across repos, cloud, and runtime—then runs automated SAST, DAST, and container checks against every active surface.",
    tag: "SCOUT · NUCLEI · SEMGREP",
    icon: Radar,
  },
  {
    index: "02",
    category: "discovery",
    title: "Exposed Endpoints Detection",
    problem: "Unauthenticated MCP routes and forgotten staging APIs sit public.",
    solution:
      "Flags internet-reachable endpoints, open buckets, and missing auth gates before automated scanners index or exploit them.",
    tag: "ATTACK SURFACE · REACHABILITY",
    icon: GlobeLock,
  },
  {
    index: "03",
    category: "discovery",
    title: "Bug Finding & P1–P4 Prioritization",
    problem: "Raw CVSS scores bury real exploit paths under noisy alert floods.",
    solution:
      "Enriches findings with NVD, CISA KEV & EPSS, then ranks true P1–P4 blast radius via a transparent weighted scorer and gated ML/SHAP plug-in.",
    tag: "SCORING_SERVICE · KEV · EPSS",
    icon: ListChecks,
  },
  {
    index: "04",
    category: "pipelines",
    title: "Pipeline Credential Leak Guard",
    problem: "API keys and tokens leak through CI/CD logs, configs, and builds.",
    solution:
      "Redacts secrets in worker logs and DLQs, keeps config_ref secret pointers only, and detects exposed credentials inside delivery pipelines.",
    tag: "SECRET REDACTION · VAULT REF",
    icon: KeyRound,
  },
  {
    index: "05",
    category: "pipelines",
    title: "Multi-Profile Access & Pipeline Mismatch",
    problem: "Shared profiles and config drift open silent privilege gaps.",
    solution:
      "Surfaces over-scoped multi-profile access, staging-vs-prod pipeline mismatches, and role drift across repos, cloud roles, and runtime jobs.",
    tag: "RBAC · PROFILE DRIFT",
    icon: Shield,
  },
  {
    index: "06",
    category: "pipelines",
    title: "Ingestion Deduplication & Provenance",
    problem: "Duplicate CSV/JSON exports and broken rows corrupt triage queues.",
    solution:
      "Idempotent SHA-256 deduplication preserves immutable raw_finding_payloads and isolates malformed records safely inside quarantined_records.",
    tag: "SHA-256 DEDUP · QUARANTINE",
    icon: Database,
  },
  {
    index: "07",
    category: "governance",
    title: "Bounded AI & HITL Approval Gates",
    problem: "Unchecked automation files bad tickets or closes real bugs early.",
    solution:
      "Agents 01–03 stay strictly deterministic; Agents 04–05 enforce JSON/citation guardrails and block ticket creation until human approval + closure proof.",
    tag: "HITL 403 GATE · ORCHESTRATOR",
    icon: GitPullRequest,
  },
  {
    index: "08",
    category: "governance",
    title: "Tamper-Evident Audit & Tenant Isolation",
    problem: "Security reviews fail without provable multi-tenant integrity.",
    solution:
      "Append-only SHA-256 hash-chained audit_logs per org with live integrity checks, strict 5-role RBAC, and 404 cross-tenant scoping.",
    tag: "HASH CHAIN · TENANT SCOPE",
    icon: FileCheck2,
  },
];

export function CapabilitiesSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const manualOverrideRef = React.useRef(false);
  const [category, setCategory] = React.useState<CapabilityCategory>("all");
  const [activeIndex, setActiveIndex] = React.useState(0);

  // Extended pinned scroll walkthrough cycling smoothly across all 8 capabilities
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const progressScaleX = useTransform(smoothScroll, [0, 1], [0, 1]);
  const gridScale = useTransform(smoothScroll, [0, 1], [1, 1.1]);
  const gridY = useTransform(smoothScroll, [0, 1], [14, -22]);
  const bgShade = useTransform(
    smoothScroll,
    [0, 0.5, 1],
    ["oklch(0.99 0 0)", "oklch(0.975 0.004 148)", "oklch(0.96 0.007 148)"],
  );

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (manualOverrideRef.current || category !== "all") return;
    const idx = Math.min(
      CAPABILITIES.length - 1,
      Math.max(0, Math.floor(latest * CAPABILITIES.length)),
    );
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  const handleSelectCard = (idx: number) => {
    manualOverrideRef.current = true;
    setActiveIndex(idx);
    window.setTimeout(() => {
      manualOverrideRef.current = false;
    }, 1400);
  };

  const handleSelectCategory = (cat: CapabilityCategory) => {
    manualOverrideRef.current = true;
    setCategory(cat);
    const firstMatch =
      cat === "all" ? 0 : CAPABILITIES.findIndex((c) => c.category === cat);
    if (firstMatch >= 0) setActiveIndex(firstMatch);
    window.setTimeout(() => {
      manualOverrideRef.current = false;
    }, 1400);
  };

  const activeItem = CAPABILITIES[activeIndex]!;

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="relative h-[360vh] w-full border-b border-border bg-background text-foreground"
    >
      {/* Sticky full-viewport architectural showcase */}
      <motion.div
        style={{ backgroundColor: bgShade }}
        className="sticky top-20 flex min-h-[calc(100vh-5rem)] w-full flex-col justify-center overflow-hidden"
      >
        {/* Top scroll progress hairline */}
        <div className="absolute inset-x-0 top-0 z-30 h-px bg-border">
          <motion.div
            style={{ scaleX: progressScaleX, transformOrigin: "left center" }}
            className="h-[2px] w-full -translate-y-px bg-brand"
          />
        </div>

        {/* Parallax subtle grid backdrop */}
        <motion.div
          aria-hidden="true"
          style={{ scale: gridScale, y: gridY }}
          className="pointer-events-none absolute inset-0 bg-line-grid-subtle opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black_25%,transparent_100%)] will-change-transform"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-6 md:px-10 md:py-8">
          {/* Header Row */}
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-subtle px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-foreground">
                  <span className="size-1.5 rounded-full bg-brand" />
                  What Prioris Solves
                </span>
                <span className="font-mono text-[10px] font-medium tabular-nums uppercase tracking-[0.2em] text-muted-foreground">
                  {activeItem.index} / 0{CAPABILITIES.length}
                </span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-4xl lg:text-[42px]">
                From hidden endpoints to{" "}
                <span className="inline-block rounded-sm bg-brand px-2.5 py-0.5 text-brand-foreground">
                  audit-proof fixes.
                </span>
              </h2>
            </div>

            {/* Category Filter Pills (highlights active group during scroll too) */}
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => {
                const isSelected = category === cat.id;
                const isScrollGroup =
                  category === "all" && cat.id === activeItem.category;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    className={cn(
                      "cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] font-medium transition-colors",
                      isSelected
                        ? "border-foreground bg-foreground text-background"
                        : isScrollGroup
                          ? "border-brand-border bg-brand-subtle text-foreground"
                          : "border-border bg-card text-muted-foreground hover:border-brand-border hover:text-foreground",
                    )}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4×2 Architectural Capabilities Grid — active card sweeps sequentially on scroll */}
          <div className="mt-6 grid grid-cols-1 border-l border-t border-border md:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((item, idx) => {
              const Icon = item.icon;
              const isActive = idx === activeIndex;
              const isDimmed =
                category !== "all" && item.category !== category;

              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => handleSelectCard(idx)}
                  onMouseEnter={() => handleSelectCard(idx)}
                  className={cn(
                    "group relative flex cursor-pointer flex-col justify-between border-b border-r border-border p-4 text-left transition-all duration-200 md:p-5",
                    isActive
                      ? "z-10 bg-brand-subtle ring-1 ring-inset ring-brand-border"
                      : isDimmed
                        ? "bg-muted/40 opacity-40 hover:opacity-100"
                        : "bg-card hover:bg-muted/50",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "rounded-sm border px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums transition-colors",
                          isActive
                            ? "border-brand-border bg-brand text-brand-foreground"
                            : "border-border bg-muted text-muted-foreground",
                        )}
                      >
                        {item.index}
                      </span>
                      <span
                        className={cn(
                          "flex size-7 items-center justify-center rounded-md border transition-colors",
                          isActive
                            ? "border-brand-border bg-card text-foreground"
                            : "border-border bg-background text-muted-foreground",
                        )}
                      >
                        <Icon className="size-3.5" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-base font-bold leading-snug tracking-tight text-foreground">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 font-mono text-[10px] leading-relaxed text-destructive">
                      {item.problem}
                    </p>
                  </div>

                  <div className="mt-3.5 border-t border-border/75 pt-2.5">
                    <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      {item.tag}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Active Capability Spotlight Readout (crossfades smoothly on scroll) */}
          <div className="mt-4 min-h-[76px] overflow-hidden rounded-lg border border-border bg-card px-5 py-3.5 shadow-token">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.index}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-center md:gap-6"
              >
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="rounded-sm bg-brand px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-foreground">
                    {activeItem.index} // SOLVED
                  </span>
                  <span className="font-sans text-sm font-semibold text-foreground">
                    {activeItem.title}
                  </span>
                </div>
                <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm md:text-right">
                  {activeItem.solution}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default CapabilitiesSection;
