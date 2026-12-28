"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity,
  CheckCircle2,
  ChevronRight,
  FileText,
  Gauge,
  Home,
  Lock,
  Radar,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Target,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { PriorisLogoMark } from "@/components/PriorisLogoMark";

export type DashboardTabId = "pentesting" | "validation" | "surface";

type DashboardMockupProps = {
  activeTab: DashboardTabId;
  className?: string;
};

const SIDEBAR_ITEMS: {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  tab?: DashboardTabId;
}[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "cockpit", label: "Cockpit", icon: Gauge },
  { id: "chains", label: "Chains", icon: ShieldAlert, tab: "pentesting" },
  { id: "validation", label: "Proof", icon: ShieldCheck, tab: "validation" },
  { id: "surface", label: "Surface", icon: Radar, tab: "surface" },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "settings", label: "Settings", icon: Settings },
];

function KpiRing({
  value,
  label,
  sublabel,
  tone,
}: {
  value: string;
  label: string;
  sublabel: string;
  tone: "destructive" | "brand" | "muted";
}) {
  const strokeColor =
    tone === "destructive"
      ? "var(--destructive)"
      : tone === "brand"
        ? "var(--brand)"
        : "var(--muted-foreground)";

  const dash = tone === "destructive" ? "76 100" : tone === "brand" ? "88 100" : "24 100";

  return (
    <div className="flex items-center gap-2.5 rounded-md border border-border/80 bg-background/60 px-2.5 py-2">
      <div className="relative flex size-9 shrink-0 items-center justify-center">
        <svg viewBox="0 0 36 36" className="size-9 -rotate-90" aria-hidden="true">
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke="var(--border)"
            strokeWidth="2.5"
          />
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={dash}
          />
        </svg>
        <span className="absolute font-mono text-xs font-semibold tabular-nums text-foreground">
          {value}
        </span>
      </div>
      <div className="min-w-0 leading-tight">
        <p className="truncate text-[10px] font-medium text-foreground">
          {label}
        </p>
        <p className="truncate font-mono text-[9px] text-muted-foreground">
          {sublabel}
        </p>
      </div>
    </div>
  );
}

/**
 * Drop-in dark Prioris Dashboard preview mockup.
 * Scoped with `.dark` so it uses Vercel theme tokens directly with zero
 * hardcoded hex values. Replace this component whenever the production
 * dashboard screenshot or interactive embed is ready.
 */
export function DashboardMockup({
  activeTab,
  className,
}: DashboardMockupProps) {
  return (
    <div
      className={cn(
        "dark w-full overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-2xl",
        className,
      )}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-border bg-card px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-background/80 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
          <Lock className="size-2.5 text-brand" aria-hidden="true" />
          <span>app.prioris.cortex.security</span>
        </div>
        <span className="hidden rounded-sm border border-brand-border bg-brand-subtle px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider text-brand sm:inline-block">
          Client Preview
        </span>
      </div>

      {/* App Shell */}
      <div className="grid min-h-[410px] grid-cols-1 sm:grid-cols-[62px_1fr] md:min-h-[450px]">
        {/* Narrow Sidebar */}
        <aside className="hidden flex-col items-center gap-1.5 border-r border-border bg-sidebar py-3 sm:flex">
          <div className="mb-3 flex size-9 items-center justify-center rounded-md border border-border bg-card">
            <PriorisLogoMark className="size-5" />
          </div>
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const isSelected = item.tab === activeTab;
            return (
              <div
                key={item.id}
                className={cn(
                  "flex w-12 flex-col items-center gap-1 rounded-md py-1.5 text-[9px] transition-colors",
                  isSelected
                    ? "bg-brand-subtle text-brand border border-brand-border"
                    : "text-muted-foreground",
                )}
              >
                <Icon className="size-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </aside>

        {/* Active View Content */}
        <div className="relative overflow-hidden bg-background p-4 md:p-5">
          <AnimatePresence mode="wait">
            {activeTab === "pentesting" && (
              <motion.div
                key="pentesting"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col gap-3.5"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-sans text-sm font-semibold text-foreground">
                    Attack Chains
                  </h4>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    LIVE RUN // 08 CHAINS
                  </span>
                </div>

                {/* KPI Rings Row */}
                <div className="grid grid-cols-2 gap-2 lg:grid-cols-3">
                  <KpiRing
                    value="8"
                    label="Critical & High"
                    sublabel="4 Crit · 4 High"
                    tone="destructive"
                  />
                  <KpiRing
                    value="8"
                    label="Confirmed"
                    sublabel="8 out of 8"
                    tone="brand"
                  />
                  <div className="hidden lg:block">
                    <KpiRing
                      value="0"
                      label="Hypothetical"
                      sublabel="Zero noise"
                      tone="muted"
                    />
                  </div>
                </div>

                {/* Split chains list + detail */}
                <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-[0.82fr_1.18fr]">
                  {/* Left Chains list */}
                  <div className="space-y-2">
                    {[
                      {
                        sev: "Critical",
                        title: "Full control of prod inference...",
                        meta: "5 steps · Active",
                        active: false,
                      },
                      {
                        sev: "Critical",
                        title: "Unauthenticated MCP endpoint...",
                        meta: "3 steps · Validated",
                        active: true,
                      },
                      {
                        sev: "Critical",
                        title: "Supplier RAG record leak via...",
                        meta: "4 steps · Validated",
                        active: false,
                      },
                      {
                        sev: "High",
                        title: "Live service-account token in...",
                        meta: "3 steps · Validated",
                        active: false,
                      },
                    ].map((chain) => (
                      <div
                        key={chain.title}
                        className={cn(
                          "rounded-md border p-2.5 text-left transition-colors",
                          chain.active
                            ? "border-brand-border bg-brand-subtle"
                            : "border-border bg-card/70",
                        )}
                      >
                        <div className="flex items-center gap-1.5">
                          <span
                            className={cn(
                              "rounded-sm px-1.5 py-0.5 font-mono text-[9px] font-medium",
                              chain.sev === "Critical"
                                ? "bg-destructive/15 text-destructive"
                                : "bg-secondary text-foreground",
                            )}
                          >
                            {chain.sev}
                          </span>
                          <span className="inline-flex items-center gap-0.5 rounded-sm border border-brand-border bg-brand-subtle px-1.5 py-0.5 font-mono text-[9px] text-brand">
                            <CheckCircle2 className="size-2.5" aria-hidden="true" />
                            Validated
                          </span>
                        </div>
                        <p className="mt-1.5 truncate text-[11px] font-medium text-foreground">
                          {chain.title}
                        </p>
                        <p className="mt-0.5 font-mono text-[9px] text-muted-foreground">
                          {chain.meta}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Right detail pane */}
                  <div className="flex flex-col rounded-md border border-border bg-card/70 p-3.5">
                    <div className="flex items-center gap-2">
                      <span className="rounded-sm bg-destructive/15 px-1.5 py-0.5 font-mono text-[9px] font-medium text-destructive">
                        Critical
                      </span>
                      <span className="rounded-sm border border-brand-border bg-brand-subtle px-1.5 py-0.5 font-mono text-[9px] text-brand">
                        Validated
                      </span>
                    </div>

                    <h5 className="mt-2.5 text-xs font-semibold leading-snug text-foreground">
                      Unauthenticated MCP endpoint grants unrestricted read
                      access to enterprise CRM data
                    </h5>
                    <p className="mt-1.5 font-mono text-[9px] text-muted-foreground">
                      ASSET: mcp.crm.example · BACKEND: Salesforce RAG
                    </p>

                    <div className="mt-3 flex gap-4 border-b border-border pb-1.5 font-mono text-[10px]">
                      <span className="border-b border-brand pb-1 text-foreground">
                        Overview 2
                      </span>
                      <span className="text-muted-foreground">Proof 2</span>
                      <span className="text-muted-foreground">Remediation</span>
                    </div>

                    {/* Visual attack chain steps */}
                    <div className="mt-3 flex-1 rounded-md border border-border bg-background/80 p-3 bg-line-grid-subtle">
                      <p className="mb-2.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                        Attack Chain Steps
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="rounded-sm border border-border bg-card px-2 py-1.5">
                          <span className="block font-mono text-[8px] text-muted-foreground">
                            ENTRY
                          </span>
                          <span className="text-[10px] font-medium text-foreground">
                            Unauth. Actor
                          </span>
                        </div>
                        <ChevronRight className="size-3 text-muted-foreground" aria-hidden="true" />
                        <div className="rounded-sm border border-destructive/50 bg-destructive/10 px-2 py-1.5">
                          <span className="block font-mono text-[8px] text-destructive">
                            STEP 01 · 6.4
                          </span>
                          <span className="text-[10px] font-medium text-foreground">
                            /mcp Exposed
                          </span>
                        </div>
                        <ChevronRight className="size-3 text-muted-foreground" aria-hidden="true" />
                        <div className="rounded-sm border border-brand-border bg-brand-subtle px-2 py-1.5">
                          <span className="block font-mono text-[8px] text-brand">
                            STEP 02 · PROOF
                          </span>
                          <span className="text-[10px] font-medium text-foreground">
                            Token Bypass
                          </span>
                        </div>
                      </div>
                      <p className="mt-3 text-[10px] leading-relaxed text-muted-foreground">
                        An unauthenticated prompt injection chains through the
                        exposed MCP server into live customer records.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "validation" && (
              <motion.div
                key="validation"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col gap-3.5"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-sans text-sm font-semibold text-foreground">
                    Adversarial Exposure Validation
                  </h4>
                  <span className="rounded-sm border border-brand-border bg-brand-subtle px-2 py-0.5 font-mono text-[9px] text-brand">
                    AUTO-VERIFY ON
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { k: "Reproducible", v: "14 / 14", c: "text-brand" },
                    { k: "Suppressed", v: "91.4%", c: "text-foreground" },
                    { k: "Drift Alerts", v: "03", c: "text-destructive" },
                  ].map((item) => (
                    <div
                      key={item.k}
                      className="rounded-md border border-border bg-card/70 px-3 py-2.5"
                    >
                      <span className="block font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                        {item.k}
                      </span>
                      <span
                        className={cn(
                          "mt-1 block font-mono text-base font-semibold tabular-nums",
                          item.c,
                        )}
                      >
                        {item.v}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex-1 divide-y divide-border overflow-hidden rounded-md border border-border bg-card/70">
                  {[
                    {
                      name: "Prompt Override → Tool Invocation",
                      env: "prod-agent-04",
                      status: "PROVEN",
                      tone: "destructive",
                    },
                    {
                      name: "Over-Scoped Vector DB Token",
                      env: "rag-billing",
                      status: "PROVEN",
                      tone: "destructive",
                    },
                    {
                      name: "External Model Egress Check",
                      env: "gateway-east",
                      status: "BLOCKED",
                      tone: "brand",
                    },
                    {
                      name: "IAM Role Assumption Chain",
                      env: "k8s-inference",
                      status: "RE-CHECKED",
                      tone: "brand",
                    },
                  ].map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center justify-between gap-3 px-3.5 py-3"
                    >
                      <div>
                        <p className="text-[11px] font-medium text-foreground">
                          {row.name}
                        </p>
                        <p className="font-mono text-[9px] text-muted-foreground">
                          TARGET: {row.env}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "rounded-sm px-2 py-0.5 font-mono text-[9px] font-medium",
                          row.tone === "destructive"
                            ? "bg-destructive/15 text-destructive"
                            : "border border-brand-border bg-brand-subtle text-brand",
                        )}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 rounded-md border border-brand-border bg-brand-subtle px-3 py-2 font-mono text-[10px] text-brand">
                  <Activity className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    Evidence bundles export directly to Jira, Linear, and Slack.
                  </span>
                </div>
              </motion.div>
            )}

            {activeTab === "surface" && (
              <motion.div
                key="surface"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col gap-3.5"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-sans text-sm font-semibold text-foreground">
                    Attack Surface Inventory
                  </h4>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    261 AI ASSETS
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { label: "Shadow LLM APIs", count: "24", pct: 76, alert: true },
                    { label: "MCP Servers", count: "18", pct: 62, alert: true },
                    { label: "Agent Workflows", count: "62", pct: 48, alert: false },
                    { label: "Vector Stores", count: "39", pct: 34, alert: false },
                  ].map((asset) => (
                    <div
                      key={asset.label}
                      className="rounded-md border border-border bg-card/70 p-3"
                    >
                      <div className="flex items-baseline justify-between">
                        <span className="text-[11px] font-medium text-foreground">
                          {asset.label}
                        </span>
                        <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                          {asset.count}
                        </span>
                      </div>
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-border">
                        <div
                          className={cn(
                            "h-full rounded-full",
                            asset.alert ? "bg-destructive" : "bg-brand",
                          )}
                          style={{ width: `${asset.pct}%` }}
                        />
                      </div>
                      <span className="mt-1.5 block font-mono text-[9px] text-muted-foreground">
                        {asset.alert ? "PRIORITY REVIEW" : "MONITORED"}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex-1 rounded-md border border-border bg-card/70 p-3.5 bg-line-grid-subtle">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      <Target className="size-3 text-brand" aria-hidden="true" />
                      Discovery Coverage
                    </span>
                    <span className="font-mono text-xs font-semibold text-brand">
                      98.2%
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                    {["Cloud", "Repos", "Runtime"].map((src) => (
                      <div
                        key={src}
                        className="rounded-sm border border-border bg-background/80 py-2 font-mono text-[10px] text-foreground"
                      >
                        {src}
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-[10px] leading-relaxed text-muted-foreground">
                    Continuous passive + active discovery automatically maps new
                    AI deployments as soon as code merges or containers boot.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
