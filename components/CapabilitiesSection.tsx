"use client";

import * as React from "react";
import { motion } from "motion/react";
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
  const [category, setCategory] = React.useState<CapabilityCategory>("all");

  const visible =
    category === "all"
      ? CAPABILITIES
      : CAPABILITIES.filter((item) => item.category === category);

  return (
    <section
      id="capabilities"
      className="relative w-full overflow-x-clip border-b border-border bg-background py-20 text-foreground md:py-24"
    >
      {/* Subtle localized architectural grid wash at top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-line-grid-subtle opacity-65 [mask-image:linear-gradient(to_bottom,black_0%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-10">
        {/* Header Row */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-subtle px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-foreground">
              <span className="size-1.5 rounded-full bg-brand" />
              What Prioris Solves
            </div>
            <h2 className="mt-4 font-serif text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl md:text-5xl">
              From hidden endpoints to{" "}
              <span className="inline-block rounded-sm bg-brand px-2.5 py-0.5 text-brand-foreground">
                audit-proof fixes.
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
              Built directly on Cortex&apos;s backend capabilities—catching
              exposed routes, pipeline leaks, multi-profile drift, and noisy
              scan queues before they compound into breaches.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={cn(
                    "cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors",
                    isActive
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-card text-muted-foreground hover:border-brand-border hover:text-foreground",
                  )}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline-Ruled Architectural Capabilities Grid */}
        <div className="mt-12 grid grid-cols-1 border-l border-t border-border md:grid-cols-2 lg:grid-cols-4">
          {visible.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.index}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(idx * 0.04, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex min-h-[270px] flex-col justify-between border-b border-r border-border bg-card p-6 transition-colors hover:bg-brand-subtle"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-sm border border-border bg-muted px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-muted-foreground transition-colors group-hover:border-brand-border group-hover:bg-brand group-hover:text-brand-foreground">
                      {item.index}
                    </span>
                    <span className="flex size-8 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors group-hover:border-brand-border">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-lg font-bold leading-snug tracking-tight text-foreground">
                    {item.title}
                  </h3>

                  <p className="mt-2 font-mono text-[11px] leading-relaxed text-destructive">
                    {item.problem}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.solution}
                  </p>
                </div>

                <div className="mt-6 border-t border-border/80 pt-3">
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-foreground/75">
                    {item.tag}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CapabilitiesSection;
