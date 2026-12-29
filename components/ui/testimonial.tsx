"use client";

import * as React from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  AlertTriangle,
  Check,
  Globe,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  TrendingUp,
} from "lucide-react";

import { cn } from "@/lib/utils";

type SignalCard = {
  id: string;
  source: string;
  platform: string;
  summary: string;
  tone: "grid" | "brand" | "dark";
  icon: React.ComponentType<{ className?: string }>;
};

const ROW_1: readonly SignalCard[] = [
  {
    id: "anthropic",
    source: "Anthropic Threat Report",
    platform: "Research · AI Labs",
    summary:
      "Autonomous AI workflows executed 80–90% of routine recon and exploit steps—sharply lowering attacker effort.",
    tone: "grid",
    icon: Sparkles,
  },
  {
    id: "reddit",
    source: "r/netsec · Reddit",
    platform: "Security Community",
    summary:
      "Teams don't lack alerts—they lack context to filter reachable P1 bugs before active exploits arrive.",
    tone: "brand",
    icon: MessageSquare,
  },
];

const ROW_2: readonly SignalCard[] = [
  {
    id: "openai",
    source: "OpenAI Defense",
    platform: "AI Safety",
    summary:
      "Frontier models can uncover hundreds of critical flaws in foundational software.",
    tone: "dark",
    icon: Terminal,
  },
  {
    id: "x-appsec",
    source: "X · AppSec",
    platform: "Practitioners",
    summary:
      "Static CVSS misses exposed keys, MCP routes, and chained blast radius.",
    tone: "dark",
    icon: Globe,
  },
  {
    id: "metr",
    source: "METR Evals",
    platform: "Safety Research",
    summary:
      "Autonomous agents can chain multi-step actions across connected systems.",
    tone: "dark",
    icon: ShieldAlert,
  },
];

const ROW_3: readonly SignalCard[] = [
  {
    id: "google",
    source: "Google Threat Intel",
    platform: "Threat Tracking",
    summary:
      "AI accelerates zero-day paths—making patch prioritization speed the real bottleneck.",
    tone: "brand",
    icon: TrendingUp,
  },
  {
    id: "cisa",
    source: "CISA KEV Advisory",
    platform: "Vulnerability Catalog",
    summary:
      "Weaponization now hits within hours of disclosure—forcing teams to fix reachable bugs before code ships.",
    tone: "grid",
    icon: ShieldCheck,
  },
];

const PRE_DEPLOY_CHECKS = [
  {
    step: "01",
    label: "SAST & Secret Gate",
    detail:
      "Block SQLi, IDOR, exposed .env keys, and poisoned packages before merge.",
  },
  {
    step: "02",
    label: "Reachability Validation",
    detail:
      "Confirm whether a flaw actually links to live endpoints or production data.",
  },
  {
    step: "03",
    label: "Verified P1 Patch PRs",
    detail:
      "Close critical issues prior to deploy instead of fighting breaches in prod.",
  },
] as const;

function BentoSignalCard({
  card,
  compact = false,
}: {
  card: SignalCard;
  compact?: boolean;
}) {
  const Icon = card.icon;
  const isDark = card.tone === "dark";
  const isBrand = card.tone === "brand";

  return (
    <article
      className={cn(
        "relative flex flex-col justify-between overflow-hidden rounded-xl border p-4 shadow-token",
        compact ? "min-h-[146px]" : "min-h-[154px]",
        isDark
          ? "dark border-border bg-background text-foreground"
          : isBrand
            ? "border-brand-border bg-brand text-brand-foreground"
            : "border-border bg-card text-foreground",
      )}
    >
      {card.tone === "grid" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-line-grid-subtle opacity-75 [mask-image:radial-gradient(ellipse_90%_75%_at_50%_0%,black_40%,transparent_100%)]"
        />
      )}

      <p
        className={cn(
          "relative z-10 leading-snug",
          compact ? "text-xs" : "text-[13px]",
          isBrand
            ? "font-medium text-brand-foreground/95"
            : isDark
              ? "text-foreground/90"
              : "text-foreground/85",
        )}
      >
        &ldquo;{card.summary}&rdquo;
      </p>

      <div className="relative z-10 mt-4 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <h3
            className={cn(
              "truncate font-sans font-semibold",
              compact ? "text-xs" : "text-sm",
              isBrand ? "text-brand-foreground" : "text-foreground",
            )}
          >
            {card.source}
          </h3>
          <p
            className={cn(
              "truncate font-mono text-[9px] uppercase tracking-wider",
              isBrand ? "text-brand-foreground/75" : "text-muted-foreground",
            )}
          >
            {card.platform}
          </p>
        </div>
        <span
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-lg border",
            isBrand
              ? "border-brand-foreground/20 bg-brand-foreground/10 text-brand-foreground"
              : isDark
                ? "border-border bg-card text-brand"
                : "border-border bg-muted text-foreground",
          )}
        >
          <Icon className="size-4" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

/**
 * Left-aligned Why Prioris section:
 * - Left column stays pinned: "This is why Prioris is here." + static PHP-CGI
 *   (CVE-2024-4577) headline card underneath.
 * - Right column: Asymmetric 2 / 3 / 2 bento reports roll upward and vanish on
 *   scroll, making room for the "Bugs need to be fixed before deploy." message.
 */
export function ClientFeedback() {
  const sectionRef = React.useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  // 3 Bento rows hold briefly at entry, then roll smoothly upward & vanish with generous spacing
  const row1Y = useTransform(smoothScroll, [0.08, 0.36], [0, -140]);
  const row1Opacity = useTransform(smoothScroll, [0.12, 0.34], [1, 0]);
  const row1Scale = useTransform(smoothScroll, [0.12, 0.34], [1, 0.94]);

  const row2Y = useTransform(smoothScroll, [0.22, 0.52], [0, -160]);
  const row2Opacity = useTransform(smoothScroll, [0.28, 0.5], [1, 0]);
  const row2Scale = useTransform(smoothScroll, [0.28, 0.5], [1, 0.94]);

  const row3Y = useTransform(smoothScroll, [0.36, 0.68], [0, -180]);
  const row3Opacity = useTransform(smoothScroll, [0.44, 0.66], [1, 0]);
  const row3Scale = useTransform(smoothScroll, [0.44, 0.66], [1, 0.94]);

  // "Bugs need to be fixed before deploy." rises and holds comfortably through the end
  const takeOverOpacity = useTransform(smoothScroll, [0.6, 0.76, 1], [0, 1, 1]);
  const takeOverY = useTransform(smoothScroll, [0.6, 0.78], [42, 0]);
  const takeOverScale = useTransform(smoothScroll, [0.6, 0.78], [0.96, 1]);

  const progressScaleX = useTransform(smoothScroll, [0, 1], [0, 1]);

  return (
    <section
      id="why-prioris"
      ref={sectionRef}
      className="relative h-[380vh] w-full border-b border-border bg-background text-foreground"
    >
      {/* Sticky full-height split stage */}
      <div className="sticky top-20 flex h-[calc(100vh-5rem)] w-full flex-col overflow-hidden">
        {/* Top progress hairline */}
        <div className="h-px w-full bg-border">
          <motion.div
            style={{ scaleX: progressScaleX, transformOrigin: "left center" }}
            className="h-[2px] w-full -translate-y-px bg-brand"
          />
        </div>

        <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-8 px-6 py-8 md:px-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          {/* LEFT COLUMN (STATIC): Left-aligned title + PHP-CGI CVE card underneath */}
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-subtle px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-foreground">
              <span className="size-1.5 rounded-full bg-brand" />
              Industry Signals // Why Prioris Exists
            </div>

            <h2 className="mt-4 font-serif text-3xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-4xl xl:text-5xl">
              This is why{" "}
              <span className="inline-block rounded-sm bg-brand px-2.5 py-0.5 text-brand-foreground">
                Prioris
              </span>{" "}
              is here.
            </h2>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              Autonomous exploitation compresses time-to-breach from weeks to
              hours. Here is why teams can&apos;t ship unprioritized risk.
            </p>

            {/* Static PHP-CGI RCE Headline Card tucked right beneath the left-aligned heading */}
            <article className="dark relative mt-6 w-full max-w-md overflow-hidden rounded-xl border-2 border-destructive/55 bg-background p-5 text-foreground shadow-token">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-line-grid-subtle opacity-60"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 90% 65% at 50% 0%, color-mix(in oklch, var(--destructive) 22%, transparent) 0%, transparent 72%)",
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-destructive/15 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-destructive">
                  <AlertTriangle className="size-3" aria-hidden="true" />
                  CISA KEV · PHP Bug
                </span>
                <span className="font-mono text-[10px] font-semibold text-destructive">
                  CVE-2024-4577
                </span>
              </div>

              <h3 className="relative z-10 mt-3.5 font-serif text-lg font-bold leading-snug tracking-tight text-foreground sm:text-xl">
                Active Exploits Erupt Just One Day After Disclosure of Critical
                PHP-CGI RCE Bug.
              </h3>

              <p className="relative z-10 mt-2 text-xs leading-relaxed text-muted-foreground">
                A Windows &ldquo;Best-Fit&rdquo; encoding flaw triggered RCE on
                default PHP-CGI setups—weaponized within 24 hours.
              </p>

              <div className="relative z-10 mt-4 grid grid-cols-2 gap-2.5 border-t border-border pt-3.5 font-mono">
                <div className="rounded-md border border-border bg-card/85 px-2.5 py-1.5">
                  <span className="block text-[8px] uppercase tracking-wider text-muted-foreground">
                    Exploit Window
                  </span>
                  <span className="block text-xs font-semibold text-destructive">
                    &lt; 24 hours
                  </span>
                </div>
                <div className="rounded-md border border-brand-border bg-brand-subtle px-2.5 py-1.5">
                  <span className="block text-[8px] uppercase tracking-wider text-brand">
                    Prioris Action
                  </span>
                  <span className="block text-xs font-semibold text-brand">
                    P1 Locked
                  </span>
                </div>
              </div>
            </article>
          </div>

          {/* RIGHT COLUMN: Rolling/vanishing 2-3-2 Bento -> "Bugs need to be fixed before deploy." */}
          <div className="relative flex min-h-[480px] w-full items-center justify-center lg:min-h-[540px]">
            {/* Phase 1: Asymmetric Bento Pattern matching reference (2 -> 3 -> 2) */}
            <div className="flex w-full flex-col gap-3">
              {/* Row 1: Wide Grid Card + Brand Card */}
              <motion.div
                style={{ y: row1Y, opacity: row1Opacity, scale: row1Scale }}
                className="grid grid-cols-1 gap-3 sm:grid-cols-[1.35fr_0.95fr] will-change-transform"
              >
                {ROW_1.map((card) => (
                  <BentoSignalCard key={card.id} card={card} />
                ))}
              </motion.div>

              {/* Row 2: 3 Equal Dark Cards */}
              <motion.div
                style={{ y: row2Y, opacity: row2Opacity, scale: row2Scale }}
                className="grid grid-cols-1 gap-3 sm:grid-cols-3 will-change-transform"
              >
                {ROW_2.map((card) => (
                  <BentoSignalCard key={card.id} card={card} compact />
                ))}
              </motion.div>

              {/* Row 3: Brand Card + Wide Grid Card */}
              <motion.div
                style={{ y: row3Y, opacity: row3Opacity, scale: row3Scale }}
                className="grid grid-cols-1 gap-3 sm:grid-cols-[0.95fr_1.35fr] will-change-transform"
              >
                {ROW_3.map((card) => (
                  <BentoSignalCard key={card.id} card={card} />
                ))}
              </motion.div>
            </div>

            {/* Phase 2: Takes over the entire right area after the bento rows roll away */}
            <motion.div
              style={{
                opacity: takeOverOpacity,
                y: takeOverY,
                scale: takeOverScale,
              }}
              className="pointer-events-none absolute inset-0 flex flex-col justify-center rounded-2xl border border-border bg-card p-7 shadow-token md:p-10 will-change-transform"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-line-grid-subtle opacity-65 [mask-image:radial-gradient(ellipse_75%_65%_at_80%_20%,black_30%,transparent_100%)]"
              />

              <div className="relative z-10">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  Pre-Deploy Gate // Prioris Check
                </span>

                <h3 className="mt-4 font-serif text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl xl:text-5xl">
                  Bugs need to be fixed
                  <span className="mt-2 block">
                    <span className="inline-block rounded-sm bg-brand px-3 py-0.5 text-brand-foreground">
                      before deploy.
                    </span>
                  </span>
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Once code reaches production, automated exploit agents probe
                  it in minutes. Prioris catches, validates, and ranks critical
                  bugs inside CI/CD so teams fix real risk before shipping.
                </p>

                <div className="mt-7 divide-y divide-border border-t border-b border-border">
                  {PRE_DEPLOY_CHECKS.map((item) => (
                    <div
                      key={item.step}
                      className="flex items-start gap-3.5 py-3.5"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-sm border border-brand-border bg-brand-subtle text-foreground">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-sans text-sm font-semibold text-foreground">
                          <span className="mr-2 font-mono text-[10px] text-muted-foreground">
                            {item.step}
                          </span>
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ClientFeedback;
