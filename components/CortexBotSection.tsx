"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUp, Bot, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

type GuideItem = {
  id: string;
  chip: string;
  prompt: string;
  answer: string;
  tag: string;
};

const GUIDE_ITEMS: readonly GuideItem[] = [
  {
    id: "why",
    chip: "Why prioritize?",
    prompt: "Why is prioritization required when AI exposures scale?",
    answer:
      "AI systems ship new models, prompts, agents, and MCP connectors daily—multiplying alert volume far faster than security teams can patch. Without prioritization, real exploit paths disappear beneath thousands of low-impact findings.",
    tag: "PRIORITIZATION // CORE",
  },
  {
    id: "noise",
    chip: "Noise vs risk",
    prompt: "How does Prioris separate real attack chains from noise?",
    answer:
      "Instead of flagging isolated warnings, Prioris maps reachability, token scope, and runtime telemetry together—locking onto the small fraction of chained exposures that actually lead to production data or control.",
    tag: "SIGNAL // CHAINING",
  },
  {
    id: "cvss",
    chip: "CVSS vs Prioris",
    prompt: "Why can't traditional CVSS scores rank shadow AI risks?",
    answer:
      "Static severity scores ignore live context: an unauthenticated MCP route or an over-scoped RAG token can expose critical customer data with zero CVE attached. Prioris ranks by real blast radius, not paper score alone.",
    tag: "CONTEXT // SCORING",
  },
  {
    id: "fix-first",
    chip: "What to fix first",
    prompt: "Which AI exposure should our team remediate first today?",
    answer:
      "Start with internet-reachable endpoints tied to live credentials or production vector stores. Prioris validates exploitability first and hands your engineers a ranked P1 queue with reproducible proof.",
    tag: "ACTION // P1 QUEUE",
  },
];

export function CortexBotSection() {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [typedPlaceholder, setTypedPlaceholder] = React.useState("");
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [inputValue, setInputValue] = React.useState("");
  const [customReply, setCustomReply] = React.useState<{
    prompt: string;
    answer: string;
  } | null>(null);

  const activeItem = GUIDE_ITEMS[selectedIndex]!;

  // Smooth typewriter animation cycling through "why prioritization is required" prompts
  React.useEffect(() => {
    if (inputValue.length > 0) return;

    const target = activeItem.prompt;
    let timer: number;

    if (!isDeleting && typedPlaceholder.length < target.length) {
      timer = window.setTimeout(() => {
        setTypedPlaceholder(target.slice(0, typedPlaceholder.length + 1));
      }, 34);
    } else if (!isDeleting && typedPlaceholder.length === target.length) {
      timer = window.setTimeout(() => {
        setIsDeleting(true);
      }, 2400);
    } else if (isDeleting && typedPlaceholder.length > 0) {
      timer = window.setTimeout(() => {
        setTypedPlaceholder(target.slice(0, typedPlaceholder.length - 1));
      }, 18);
    } else {
      setIsDeleting(false);
      setSelectedIndex((prev) => (prev + 1) % GUIDE_ITEMS.length);
    }

    return () => window.clearTimeout(timer);
  }, [typedPlaceholder, isDeleting, activeItem.prompt, inputValue.length]);

  const handleChipClick = (idx: number) => {
    setCustomReply(null);
    setSelectedIndex(idx);
    setTypedPlaceholder(GUIDE_ITEMS[idx]!.prompt);
    setIsDeleting(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) {
      handleChipClick(selectedIndex);
      return;
    }

    const q = trimmed.toLowerCase();
    let answer =
      "Every AI deployment widens your attack surface faster than manual review can follow. Prioris prioritizes exposures by combining live reachability, chained permissions, and verified blast radius—so your team fixes what matters most first.";

    if (q.includes("cvss") || q.includes("score")) {
      answer = GUIDE_ITEMS[2]!.answer;
    } else if (q.includes("noise") || q.includes("chain")) {
      answer = GUIDE_ITEMS[1]!.answer;
    } else if (q.includes("fix") || q.includes("first") || q.includes("p1")) {
      answer = GUIDE_ITEMS[3]!.answer;
    } else if (q.includes("dashboard") || q.includes("access")) {
      answer =
        "The full Prioris client dashboard is provisioned on service request. Use 'Launch Prioris' in the top bar to request guided access to Attack Chains, Validation Proofs, and Attack Surface inventory.";
    }

    setCustomReply({ prompt: trimmed, answer });
    setInputValue("");
  };

  const displayedPrompt = customReply?.prompt ?? activeItem.prompt;
  const displayedAnswer = customReply?.answer ?? activeItem.answer;
  const displayedTag = customReply ? "CORTEX BOT // GUIDE REPLY" : activeItem.tag;

  return (
    <section
      id="cortex-bot"
      className="relative w-full border-b border-border bg-background px-6 py-24 md:px-10 md:py-32"
    >
      {/* Subtle architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_70%_65%_at_50%_50%,black_30%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Layer Eyebrow + Headline */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-subtle px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-foreground">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
            </span>
            03 // Cortex Bot Guide
          </div>

          <h2 className="mt-6 font-serif text-3xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-5xl">
            Ask why{" "}
            <span className="inline-block rounded-sm bg-brand px-3 py-0.5 text-brand-foreground">
              prioritization
            </span>{" "}
            is required.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Cortex Bot guides your team through AI exposure scoring, alert
            reduction, and remediation order—right before you unlock the full
            dashboard.
          </p>
        </div>

        {/* Interactive Prompt Console */}
        <div className="mt-12 overflow-hidden rounded-xl border border-border bg-card shadow-token">
          {/* Console top bar */}
          <div className="flex items-center justify-between border-b border-border bg-muted/50 px-5 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex size-7 items-center justify-center rounded-md border border-brand-border bg-brand-subtle text-foreground">
                <Bot className="size-4" aria-hidden="true" />
              </div>
              <div className="leading-tight">
                <p className="font-sans text-xs font-semibold text-foreground">
                  Cortex Bot
                </p>
                <p className="font-mono text-[10px] text-muted-foreground">
                  Guided Exposure Assistant
                </p>
              </div>
            </div>
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              {displayedTag}
            </span>
          </div>

          {/* Animated Bot Message Preview */}
          <div className="min-h-[150px] border-b border-border bg-background/60 px-5 py-6 md:px-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={displayedPrompt}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 rounded-sm border border-border bg-card px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider text-muted-foreground">
                    YOU
                  </span>
                  <p className="text-sm font-medium text-foreground">
                    {displayedPrompt}
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex items-center gap-1 rounded-sm border border-brand-border bg-brand-subtle px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider text-foreground">
                    <Sparkles className="size-2.5" aria-hidden="true" />
                    BOT
                  </span>
                  <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {displayedAnswer}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Prompt Input Bar with Animated Placeholder */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 bg-card px-4 py-3.5 md:px-5"
          >
            <div className="relative flex-1">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                aria-label="Ask Cortex Bot about exposure prioritization"
                className="w-full bg-transparent py-1.5 font-sans text-sm text-foreground outline-none"
              />
              {inputValue.length === 0 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 flex items-center truncate pr-4 text-sm text-muted-foreground"
                >
                  {typedPlaceholder}
                  <span className="ml-0.5 inline-block h-4 w-[1.5px] animate-pulse bg-brand" />
                </span>
              )}
            </div>

            <button
              type="submit"
              aria-label="Send prompt to Cortex Bot"
              className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand text-brand-foreground transition-opacity hover:opacity-90"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        {/* Suggested Guide Prompt Chips */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {GUIDE_ITEMS.map((item, idx) => {
            const isSelected = !customReply && idx === selectedIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleChipClick(idx)}
                className={cn(
                  "cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors",
                  isSelected
                    ? "border-brand-border bg-brand-subtle text-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-brand-border hover:text-foreground",
                )}
              >
                {item.chip}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
