"use client";

import * as React from "react";
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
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
  const sectionRef = React.useRef<HTMLElement>(null);
  const manualOverrideRef = React.useRef(false);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [typedPlaceholder, setTypedPlaceholder] = React.useState("");
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [inputValue, setInputValue] = React.useState("");
  const [customReply, setCustomReply] = React.useState<{
    prompt: string;
    answer: string;
  } | null>(null);

  // Extended pinned scrolling event (~250vh) walking through all 4 prioritization guide prompts
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  // Step through the 4 bot guide prompts automatically as the user scrolls
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (manualOverrideRef.current || inputValue.length > 0) return;
    const nextIdx =
      latest < 0.25 ? 0 : latest < 0.5 ? 1 : latest < 0.75 ? 2 : 3;
    if (nextIdx !== selectedIndex) {
      setCustomReply(null);
      setSelectedIndex(nextIdx);
      setTypedPlaceholder(GUIDE_ITEMS[nextIdx]!.prompt);
      setIsDeleting(false);
    }
  });

  const gridScale = useTransform(smoothScroll, [0, 1], [1, 1.18]);
  const gridY = useTransform(smoothScroll, [0, 1], [24, -44]);
  const orbY = useTransform(smoothScroll, [0, 1], [-36, 56]);
  const orbScale = useTransform(smoothScroll, [0, 0.5, 1], [0.9, 1.2, 0.98]);
  const headingY = useTransform(smoothScroll, [0, 0.5, 1], [18, 0, -18]);
  const headingScale = useTransform(smoothScroll, [0, 0.5, 1], [0.97, 1.02, 0.98]);
  const consoleY = useTransform(smoothScroll, [0, 0.5, 1], [28, 0, -16]);
  const consoleScale = useTransform(smoothScroll, [0, 0.5, 1], [0.97, 1, 0.985]);
  const chipsY = useTransform(smoothScroll, [0, 0.5, 1], [18, 0, -10]);
  const progressScaleX = useTransform(smoothScroll, [0, 1], [0, 1]);
  const bgShade = useTransform(
    smoothScroll,
    [0, 0.5, 1],
    ["oklch(0.99 0 0)", "oklch(0.972 0.004 148)", "oklch(0.955 0.008 148)"],
  );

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
    manualOverrideRef.current = true;
    setCustomReply(null);
    setSelectedIndex(idx);
    setTypedPlaceholder(GUIDE_ITEMS[idx]!.prompt);
    setIsDeleting(false);
    window.setTimeout(() => {
      manualOverrideRef.current = false;
    }, 1400);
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
      ref={sectionRef}
      className="relative h-[380vh] w-full border-b border-border bg-background"
    >
      <motion.div
        style={{ backgroundColor: bgShade }}
        className="sticky top-20 flex h-[calc(100vh-5rem)] w-full flex-col justify-center overflow-hidden px-6 py-8 md:px-10"
      >
        {/* Top scroll progress hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-border">
          <motion.div
            style={{ scaleX: progressScaleX, transformOrigin: "left center" }}
            className="h-[2px] w-full -translate-y-px bg-brand"
          />
        </div>

        {/* Scroll step indicator */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground md:right-10"
        >
          GUIDE 0{selectedIndex + 1} / 0{GUIDE_ITEMS.length}
        </span>

        {/* Background depth plane: drifting radial brand aura (zero GPU blur cost) */}
      <motion.div
        aria-hidden="true"
        style={{ y: orbY, scale: orbScale }}
        className="pointer-events-none absolute left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform md:size-[700px]"
      >
        <div
          className="size-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklch, var(--brand) 20%, transparent) 0%, color-mix(in oklch, var(--brand) 6%, transparent) 45%, transparent 72%)",
          }}
        />
      </motion.div>

      {/* Mid depth plane: zooming architectural grid + subtle dots */}
      <motion.div
        aria-hidden="true"
        style={{ scale: gridScale, y: gridY }}
        className="pointer-events-none absolute inset-0 bg-line-grid-subtle opacity-90 [mask-image:radial-gradient(ellipse_72%_70%_at_50%_50%,black_32%,transparent_100%)] will-change-transform"
      />

      {/* Floating depth crosshairs */}
      <motion.span
        aria-hidden="true"
        style={{ y: headingY }}
        className="pointer-events-none absolute left-8 top-16 font-mono text-xs text-muted-foreground/50 md:left-16"
      >
        +
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={{ y: consoleY }}
        className="pointer-events-none absolute bottom-16 right-8 font-mono text-xs text-muted-foreground/50 md:right-16"
      >
        +
      </motion.span>

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Layer Eyebrow + Headline with depth lift */}
        <motion.div
          style={{ y: headingY, scale: headingScale }}
          className="text-center will-change-transform"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-subtle px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-foreground">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
            </span>
            03 // Cortex Bot Guide
          </div>

          <h2 className="mt-6 font-serif text-3xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-5xl">
            Ask why{" "}
            <span className="inline-block rounded-sm bg-brand px-3 py-0.5 text-brand-foreground shadow-[0_14px_38px_-10px_color-mix(in_oklch,var(--brand)_60%,transparent)]">
              prioritization
            </span>{" "}
            is required.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Cortex Bot guides your team through AI exposure scoring, alert
            reduction, and remediation order—right before you unlock the full
            dashboard.
          </p>
        </motion.div>

        {/* Interactive Prompt Console with elevated parallax depth */}
        <motion.div
          style={{ y: consoleY, scale: consoleScale }}
          className="mt-12 overflow-hidden rounded-xl border border-border bg-card shadow-[0_24px_60px_-20px_color-mix(in_oklch,var(--foreground)_14%,transparent)] will-change-transform"
        >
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
        </motion.div>

        {/* Suggested Guide Prompt Chips with subtle parallax offset */}
        <motion.div
          style={{ y: chipsY }}
          className="mt-5 flex flex-wrap items-center justify-center gap-2.5 will-change-transform"
        >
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
        </motion.div>
      </div>
      </motion.div>
    </section>
  );
}
