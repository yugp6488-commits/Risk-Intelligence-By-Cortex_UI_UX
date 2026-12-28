"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

import { cn } from "@/lib/utils";

type PriorisLogoMarkProps = {
  className?: string;
};

/**
 * Compact 3-bar ascending priority mark for the navbar and small surfaces.
 */
export function PriorisLogoMark({ className }: PriorisLogoMarkProps) {
  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-6 shrink-0", className)}
    >
      {/* Bottom bar (lowest priority) */}
      <polygon
        points="4,21 15,21 18,16.5 7,16.5"
        className="fill-foreground/85"
      />
      {/* Middle bar */}
      <polygon
        points="7,14.5 21,14.5 24,10 10,10"
        style={{
          fill: "color-mix(in oklch, var(--brand) 42%, var(--foreground))",
        }}
      />
      {/* Top bar (highest priority) */}
      <polygon points="10,8 24,8 27,3.5 13,3.5" className="fill-brand" />
    </svg>
  );
}

type NodePoint = {
  x: number;
  y: number;
  tone: "light" | "dark";
};

export const P_NODES: readonly NodePoint[] = [
  { x: 64, y: 34, tone: "dark" }, // 0: top-left
  { x: 168, y: 34, tone: "light" }, // 1: top shoulder
  { x: 216, y: 78, tone: "dark" }, // 2: upper-right bevel
  { x: 216, y: 152, tone: "light" }, // 3: lower-right vertical
  { x: 180, y: 198, tone: "dark" }, // 4: bowl bottom-right
  { x: 118, y: 198, tone: "light" }, // 5: stem inner shoulder
  { x: 118, y: 250, tone: "dark" }, // 6: stem bottom-right
  { x: 64, y: 250, tone: "light" }, // 7: stem bottom-left
  { x: 64, y: 134, tone: "light" }, // 8: stem mid-left
];

export const NODE_RADIUS = 8.5;
const SEGMENT_GAP = 14.5;

export const TRIMMED_SEGMENTS = P_NODES.map((from, i) => {
  const to = P_NODES[(i + 1) % P_NODES.length]!;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  return {
    x1: from.x + ux * SEGMENT_GAP,
    y1: from.y + uy * SEGMENT_GAP,
    x2: to.x - ux * SEGMENT_GAP,
    y2: to.y - uy * SEGMENT_GAP,
  };
});

type PriorisHeroLogoProps = {
  className?: string;
  showWordmark?: boolean;
  showPulse?: boolean;
  glow?: boolean;
};

/**
 * Full precision vector recreation of the Prioris P-node emblem with 3
 * ascending priority bars and transparent node gaps so the architectural grid
 * flows cleanly through the mark.
 */
export function PriorisHeroLogo({
  className,
  showWordmark = true,
  showPulse = true,
  glow = false,
}: PriorisHeroLogoProps) {
  const darkOlive = "color-mix(in oklch, var(--brand) 36%, var(--foreground))";

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center select-none",
        className,
      )}
    >
      {/* Breathing luminous aura behind the emblem when glow is enabled */}
      {glow && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[44%] size-60 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:size-72"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklch, var(--brand) 55%, transparent) 0%, color-mix(in oklch, var(--brand) 16%, transparent) 55%, transparent 100%)",
          }}
          animate={{
            opacity: [0.42, 0.85, 0.42],
            scale: [0.92, 1.12, 0.92],
          }}
          transition={{
            duration: 3.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}

      <motion.svg
        viewBox="0 0 280 282"
        fill="none"
        role="img"
        aria-label="Prioris by Cortex emblem"
        className={cn(
          "relative z-10 h-auto overflow-visible",
          glow ? "w-56 sm:w-64 md:w-72" : "w-60 sm:w-72 md:w-80",
        )}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {glow && (
          <defs>
            <filter
              id="prioris-brand-glow"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        )}
        {/* Outer P-node trimmed segments */}
        <g stroke="var(--foreground)" strokeWidth={9.5} strokeLinecap="butt">
          {TRIMMED_SEGMENTS.map((seg, i) => (
            <motion.line
              key={i}
              x1={seg.x1}
              y1={seg.y1}
              x2={seg.x2}
              y2={seg.y2}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: 0.55,
                delay: 0.08 + i * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          ))}
        </g>

        {/* Inner 3 ascending priority bars */}
        <g>
          <motion.polygon
            points="98,166 164,132 164,149 98,183"
            className="fill-foreground"
            initial={{ opacity: 0, x: -8 }}
            animate={
              glow
                ? { opacity: [0.85, 1, 0.85], x: 0 }
                : { opacity: 1, x: 0 }
            }
            transition={
              glow
                ? {
                    x: { duration: 0.45, delay: 0.36, ease: "easeOut" },
                    opacity: {
                      duration: 2.8,
                      delay: 0.9,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }
                : { duration: 0.45, delay: 0.36, ease: "easeOut" }
            }
          />
          <motion.polygon
            points="108,136 174,102 174,119 108,153"
            style={{ fill: darkOlive }}
            initial={{ opacity: 0, x: -8 }}
            animate={
              glow
                ? { opacity: [0.78, 1, 0.78], x: 0 }
                : { opacity: 1, x: 0 }
            }
            transition={
              glow
                ? {
                    x: { duration: 0.45, delay: 0.46, ease: "easeOut" },
                    opacity: {
                      duration: 2.8,
                      delay: 1.25,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }
                : { duration: 0.45, delay: 0.46, ease: "easeOut" }
            }
          />
          <motion.polygon
            points="120,104 186,70 186,87 120,121"
            className="fill-brand"
            filter={glow ? "url(#prioris-brand-glow)" : undefined}
            initial={{ opacity: 0, x: -8 }}
            animate={
              glow
                ? { opacity: [0.88, 1, 0.88], x: 0 }
                : { opacity: 1, x: 0 }
            }
            transition={
              glow
                ? {
                    x: { duration: 0.45, delay: 0.56, ease: "easeOut" },
                    opacity: {
                      duration: 2.4,
                      delay: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }
                : { duration: 0.45, delay: 0.56, ease: "easeOut" }
            }
          />
        </g>

        {/* 9 P-graph nodes */}
        <g>
          {P_NODES.map((node, i) => {
            const isLight = node.tone === "light";
            return (
              <g key={i}>
                {isLight && showPulse && (
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r={NODE_RADIUS + 1}
                    fill="none"
                    stroke="var(--brand)"
                    strokeWidth={1.35}
                    initial={{ opacity: 0, scale: 1 }}
                    animate={{
                      opacity: [0, 0.6, 0],
                      scale: [1, 2.05, 2.3],
                    }}
                    transition={{
                      duration: 3.0,
                      delay: 0.9 + i * 0.4,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                    style={{
                      transformOrigin: `${node.x}px ${node.y}px`,
                    }}
                  />
                )}
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={NODE_RADIUS}
                  filter={
                    glow && isLight ? "url(#prioris-brand-glow)" : undefined
                  }
                  style={{
                    fill: isLight ? "var(--brand)" : darkOlive,
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.12 + i * 0.04,
                    ease: [0.34, 1.56, 0.64, 1],
                  }}
                />
              </g>
            );
          })}
        </g>
      </motion.svg>

      {showWordmark && (
        <motion.div
          className="mt-1 flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="pl-[0.18em] font-sans text-4xl font-bold tracking-[0.18em] text-foreground sm:text-5xl">
            PRIORIS
          </span>
          <span className="mt-1.5 pl-[0.34em] font-sans text-xs font-medium tracking-[0.34em] text-muted-foreground sm:text-sm">
            BY CORTEX
          </span>
        </motion.div>
      )}
    </div>
  );
}

type PriorisScrollSegmentProps = {
  seg: (typeof TRIMMED_SEGMENTS)[number];
  index: number;
  progress: MotionValue<number>;
};

function PriorisScrollSegment({
  seg,
  index,
  progress,
}: PriorisScrollSegmentProps) {
  const start = 0.28 + index * 0.055;
  const end = start + 0.12;
  const pathLength = useTransform(progress, [start, end], [0, 1]);
  const opacity = useTransform(progress, [start, start + 0.03], [0, 1]);

  return (
    <motion.line
      x1={seg.x1}
      y1={seg.y1}
      x2={seg.x2}
      y2={seg.y2}
      style={{ pathLength, opacity }}
    />
  );
}

type PriorisScrollNodeProps = {
  node: NodePoint;
  index: number;
  progress: MotionValue<number>;
  darkOlive: string;
};

function PriorisScrollNode({
  node,
  index,
  progress,
  darkOlive,
}: PriorisScrollNodeProps) {
  const start = 0.26 + index * 0.055;
  const end = start + 0.1;
  const scale = useTransform(progress, [start, end], [0, 1]);
  const opacity = useTransform(progress, [start, end], [0, 1]);

  return (
    <motion.circle
      cx={node.x}
      cy={node.y}
      r={NODE_RADIUS}
      style={{
        fill: node.tone === "light" ? "var(--brand)" : darkOlive,
        scale,
        opacity,
        transformBox: "fill-box",
        transformOrigin: "center",
      }}
    />
  );
}

type PriorisScrollLogoProps = {
  progress: MotionValue<number>;
  className?: string;
};

/**
 * Scroll-driven Prioris mark:
 * - At progress 0: ONLY the 3 slanted inner priority bars are visible (scaled up).
 * - As scroll advances: the 9 outer P-nodes & trimmed segments draw around the
 *   bars and settle smoothly into the adjusted full Prioris emblem + wordmark.
 */
export function PriorisScrollLogo({
  progress,
  className,
}: PriorisScrollLogoProps) {
  const darkOlive = "color-mix(in oklch, var(--brand) 36%, var(--foreground))";

  // Start with the 3 inner bars prominently centered & slightly larger, then scale cleanly into the full P emblem
  const barsScale = useTransform(progress, [0, 0.45, 0.85], [1.45, 1.12, 1]);
  const barsY = useTransform(progress, [0, 0.85], [16, 0]);
  const wordmarkOpacity = useTransform(progress, [0.7, 0.92], [0, 1]);
  const wordmarkY = useTransform(progress, [0.7, 0.92], [12, 0]);
  const outerScale = useTransform(progress, [0.25, 0.9], [1.08, 1]);

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center select-none",
        className,
      )}
    >
      <svg
        viewBox="0 0 280 282"
        fill="none"
        role="img"
        aria-label="Prioris logo assembling on scroll"
        className="w-52 sm:w-60 md:w-64 lg:w-72 h-auto overflow-visible"
      >
        {/* Outer P-node frame (appears & draws on scroll) */}
        <motion.g
          style={{
            scale: outerScale,
            transformBox: "view-box",
            transformOrigin: "140px 141px",
          }}
        >
          <g stroke="var(--foreground)" strokeWidth={9.5} strokeLinecap="butt">
            {TRIMMED_SEGMENTS.map((seg, i) => (
              <PriorisScrollSegment
                key={i}
                seg={seg}
                index={i}
                progress={progress}
              />
            ))}
          </g>

          <g>
            {P_NODES.map((node, i) => (
              <PriorisScrollNode
                key={i}
                node={node}
                index={i}
                progress={progress}
                darkOlive={darkOlive}
              />
            ))}
          </g>
        </motion.g>

        {/* Inner 3 ascending priority bars (always visible from scroll = 0) */}
        <motion.g
          style={{
            scale: barsScale,
            y: barsY,
            transformBox: "view-box",
            transformOrigin: "142px 126px",
          }}
        >
          <polygon
            points="98,166 164,132 164,149 98,183"
            className="fill-foreground"
          />
          <polygon
            points="108,136 174,102 174,119 108,153"
            style={{ fill: darkOlive }}
          />
          <polygon
            points="120,104 186,70 186,87 120,121"
            className="fill-brand"
          />
        </motion.g>
      </svg>

      {/* Wordmark fades in as the full P emblem locks together */}
      <motion.div
        style={{ opacity: wordmarkOpacity, y: wordmarkY }}
        className="mt-1 flex flex-col items-center text-center"
      >
        <span className="pl-[0.18em] font-sans text-2xl font-bold tracking-[0.18em] text-foreground sm:text-3xl">
          PRIORIS
        </span>
        <span className="mt-1 pl-[0.34em] font-mono text-[10px] font-medium tracking-[0.34em] text-muted-foreground">
          BY CORTEX
        </span>
      </motion.div>
    </div>
  );
}
