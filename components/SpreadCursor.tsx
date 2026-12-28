"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const LIQUID_DROPS = [
  { size: 11, stiffness: 680, damping: 38, mass: 0.22, opacity: 1 },
  { size: 9.5, stiffness: 460, damping: 32, mass: 0.34, opacity: 0.88 },
  { size: 8, stiffness: 320, damping: 28, mass: 0.45, opacity: 0.72 },
  { size: 6.5, stiffness: 230, damping: 24, mass: 0.56, opacity: 0.56 },
  { size: 5, stiffness: 170, damping: 21, mass: 0.68, opacity: 0.42 },
  { size: 3.5, stiffness: 125, damping: 18, mass: 0.8, opacity: 0.28 },
] as const;

type FluidDropProps = {
  targetX: ReturnType<typeof useMotionValue<number>>;
  targetY: ReturnType<typeof useMotionValue<number>>;
  size: number;
  stiffness: number;
  damping: number;
  mass: number;
  baseOpacity: number;
  visible: boolean;
  scale: number;
};

function FluidDrop({
  targetX,
  targetY,
  size,
  stiffness,
  damping,
  mass,
  baseOpacity,
  visible,
  scale,
}: FluidDropProps) {
  const x = useSpring(targetX, { stiffness, damping, mass });
  const y = useSpring(targetY, { stiffness, damping, mass });

  return (
    <motion.div
      style={{
        x,
        y,
        width: size,
        height: size,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        opacity: visible ? baseOpacity : 0,
        scale: visible ? scale : 0.2,
      }}
      transition={{
        opacity: { duration: 0.18 },
        scale: { type: "spring", stiffness: 360, damping: 24 },
      }}
      className="absolute left-0 top-0 rounded-full bg-white"
    />
  );
}

/**
 * Minimal fluid-liquid difference cursor.
 * A tight chain of tapering white droplets trails the pointer like flowing
 * liquid—automatically inverting black on light surfaces and white on dark
 * surfaces via `mix-blend-difference`.
 */
export function SpreadCursor() {
  const [enabled, setEnabled] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [interactive, setInteractive] = React.useState(false);
  const [pressed, setPressed] = React.useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  React.useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    if (!enabled) return;

    const isInteractiveTarget = (el: EventTarget | null) => {
      if (!(el instanceof Element)) return false;
      return Boolean(
        el.closest(
          "a, button, input, textarea, select, [role='button'], [data-cursor='spread']",
        ),
      );
    };

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      setInteractive(isInteractiveTarget(e.target));
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const headScale = pressed ? 0.72 : interactive ? 1.55 : 1;
  const tailScale = pressed ? 0.8 : interactive ? 1.3 : 1;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden mix-blend-difference"
    >
      {LIQUID_DROPS.map((drop, index) => (
        <FluidDrop
          key={index}
          targetX={mouseX}
          targetY={mouseY}
          size={drop.size}
          stiffness={drop.stiffness}
          damping={drop.damping}
          mass={drop.mass}
          baseOpacity={drop.opacity}
          visible={visible}
          scale={index === 0 ? headScale : tailScale}
        />
      ))}
    </div>
  );
}
