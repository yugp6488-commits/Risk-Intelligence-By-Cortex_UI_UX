"use client";

import * as React from "react";
import { motion, useInView, type Variants } from "motion/react";

type TimelineContentProps = {
  as?: "div" | "h1" | "h2" | "p" | "article";
  animationNum: number;
  timelineRef: React.RefObject<HTMLElement | null>;
  customVariants?: Variants;
  className?: string;
  children: React.ReactNode;
};

const DEFAULT_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: Math.min(i * 0.08, 0.45),
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

/**
 * Lightweight GPU-only scroll reveal helper (replaces blur transitions to keep 60fps).
 */
export function TimelineContent({
  as = "div",
  animationNum,
  timelineRef,
  customVariants = DEFAULT_VARIANTS,
  className,
  children,
}: TimelineContentProps) {
  const isInView = useInView(timelineRef, { once: true, amount: 0.12 });
  const MotionTag = motion[as];

  return (
    <MotionTag
      custom={animationNum}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={customVariants}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

export default TimelineContent;
