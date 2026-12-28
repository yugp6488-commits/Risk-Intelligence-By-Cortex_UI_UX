"use client";

import * as React from "react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";

import { GlyphBackground } from "@/components/ui/backgrounds-glyph";

type LoadingScreenProps = {
  onExitStart?: () => void;
  onComplete?: () => void;
};

export function LoadingScreen({ onExitStart, onComplete }: LoadingScreenProps) {
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const scrimRef = React.useRef<HTMLDivElement>(null);
  const line1Ref = React.useRef<HTMLParagraphElement>(null);
  const line2Ref = React.useRef<HTMLHeadingElement>(null);
  const highlightRef = React.useRef<HTMLSpanElement>(null);
  const cueRef = React.useRef<HTMLButtonElement>(null);
  const onExitStartRef = React.useRef(onExitStart);
  const onCompleteRef = React.useRef(onComplete);

  const readyToScrollRef = React.useRef(false);
  const exitingRef = React.useRef(false);
  const [shaderPaused, setShaderPaused] = React.useState(false);

  React.useEffect(() => {
    onExitStartRef.current = onExitStart;
  }, [onExitStart]);

  React.useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Smooth GPU-composited curtain glide up into the landing page
  const triggerExit = React.useCallback(() => {
    if (exitingRef.current || !overlayRef.current) return;
    exitingRef.current = true;
    // Pause WebGL shader while sliding the overlay away so the glide is locked 60/120fps
    setShaderPaused(true);

    const tl = gsap.timeline({
      onComplete: () => {
        window.scrollTo(0, 0);
        onCompleteRef.current?.();
      },
    });

    tl.to(
      [line1Ref.current, line2Ref.current, cueRef.current],
      {
        y: -22,
        opacity: 0,
        duration: 0.32,
        ease: "power2.in",
        force3D: true,
      },
      0,
    );

    tl.add(() => {
      onExitStartRef.current?.();
    }, 0.16);

    tl.to(
      overlayRef.current,
      {
        yPercent: -100,
        duration: 0.72,
        ease: "expo.inOut",
        force3D: true,
      },
      0.04,
    );
  }, []);

  // Intro animation: silky glyph waves + main text reveal -> wait for user scroll to enter
  React.useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const ctx = gsap.context(() => {
      gsap.set(scrimRef.current, { opacity: 0 });
      gsap.set(line1Ref.current, { opacity: 0, y: 20, force3D: true });
      gsap.set(line2Ref.current, {
        opacity: 0,
        y: 26,
        scale: 0.985,
        force3D: true,
      });
      gsap.set(highlightRef.current, { scale: 0.95, force3D: true });
      gsap.set(cueRef.current, { opacity: 0, y: 12, force3D: true });

      const tl = gsap.timeline();

      // Waves sweep across first (~0.0s - 1.1s), then headline glides in smoothly
      tl.to(
        scrimRef.current,
        {
          opacity: 1,
          duration: 0.75,
          ease: "sine.inOut",
        },
        0.9,
      );

      tl.to(
        line1Ref.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          force3D: true,
        },
        1.05,
      );

      tl.to(
        line2Ref.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: "power3.out",
          force3D: true,
        },
        1.28,
      );

      tl.to(
        highlightRef.current,
        {
          scale: 1,
          duration: 0.55,
          ease: "power2.out",
          force3D: true,
        },
        1.4,
      );

      // Once the main text settles, unlock scroll-to-enter and reveal the subtle cue
      tl.add(() => {
        readyToScrollRef.current = true;
      }, 1.95);

      tl.to(
        cueRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: "power2.out",
          force3D: true,
        },
        1.95,
      );
    }, overlay);

    return () => {
      ctx.revert();
    };
  }, []);

  // Lock page scrolling during the intro; once the main text is shown, scrolling down smoothly enters the landing page
  React.useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevOverscroll = html.style.overscrollBehavior;

    window.scrollTo(0, 0);
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";

    let touchStartY = 0;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (!readyToScrollRef.current || exitingRef.current) return;
      if (e.deltaY > 4) {
        triggerExit();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0;
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (!readyToScrollRef.current || exitingRef.current) return;
      const currentY = e.touches[0]?.clientY ?? touchStartY;
      if (touchStartY - currentY > 18) {
        triggerExit();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const blocked = [
        "ArrowUp",
        "ArrowDown",
        "PageUp",
        "PageDown",
        "Home",
        "End",
        " ",
      ];
      if (!blocked.includes(e.key)) return;
      e.preventDefault();
      if (!readyToScrollRef.current || exitingRef.current) return;
      if (["ArrowDown", "PageDown", " ", "End"].includes(e.key)) {
        triggerExit();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      html.style.overscrollBehavior = prevOverscroll;
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [triggerExit]);

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Initializing Prioris"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden border-b border-border bg-background will-change-transform [contain:layout_paint_style]"
    >
      {/* Ultra-smooth GPU-friendly WebGL glyph wave shader */}
      <GlyphBackground
        autoPulseOnMount
        paused={shaderPaused}
        className="absolute inset-0 opacity-95"
        glowColor="#737373"
        shapeColor="#16a34a"
        alertColor="#dc2626"
        fontSize={12}
      />

      {/* Soft radial white vignette strictly for crisp headline legibility */}
      <div
        ref={scrimRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_52%_40%_at_50%_50%,color-mix(in_oklch,var(--background)_80%,transparent)_0%,transparent_100%)]"
      />

      {/* Floating Editorial Headline */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center justify-center px-6 text-center font-serif">
        <p
          ref={line1Ref}
          className="text-2xl font-medium tracking-tight text-muted-foreground sm:text-3xl md:text-4xl will-change-transform"
        >
          AI exposures scale wild.
        </p>
        <h1
          ref={line2Ref}
          className="mt-2.5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-6xl will-change-transform"
        >
          <span
            ref={highlightRef}
            className="inline-block rounded-sm bg-brand px-3.5 py-0.5 text-brand-foreground"
          >
            Prioris
          </span>{" "}
          is in action.
        </h1>
      </div>

      {/* Scroll-to-enter cue (appears smoothly after the main headline settles) */}
      <button
        ref={cueRef}
        type="button"
        onClick={() => {
          if (readyToScrollRef.current) triggerExit();
        }}
        className="absolute bottom-8 left-1/2 z-20 inline-flex -translate-x-1/2 cursor-pointer items-center gap-2 rounded-full border border-border bg-card/90 px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-foreground backdrop-blur-sm transition-colors hover:border-brand hover:bg-brand-subtle shadow-token will-change-transform"
      >
        <span>Scroll to enter</span>
        <ArrowDown
          className="size-3.5 animate-bounce text-foreground"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
