"use client";

import * as React from "react";
import gsap from "gsap";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

import { cn } from "@/lib/utils";

type ThreatRowConfig = {
  id: string;
  items: readonly string[];
  direction: "left" | "right";
  duration: number;
  className: string;
};

const THREAT_ROWS: readonly ThreatRowConfig[] = [
  {
    id: "web-bugs",
    direction: "left",
    duration: 28,
    className: "text-destructive/85 text-sm md:text-base font-mono font-medium",
    items: [
      "SQL INJECTION // DB DUMP",
      "BROKEN ACCESS CONTROL // IDOR",
      "EXPOSED .ENV // API KEYS LEAKED",
      "STORED XSS // SESSION HIJACK",
      "SSRF // CLOUD METADATA BREACH",
      "OPEN S3 BUCKET // PUBLIC READ",
      "JWT BYPASS // ADMIN TAKEOVER",
      "INSECURE DESERIALIZATION // RCE",
      "SUPPLY CHAIN // POISONED NPM PACKAGE",
      "FAIL-OPEN ERROR // AUTH SKIPPED",
    ],
  },
  {
    id: "hacker-tools",
    direction: "right",
    duration: 38,
    className: "text-destructive/45 text-xs md:text-sm font-mono",
    items: [
      "NUCLEI // MASS CVE SWEEP",
      "SQLMAP // AUTOMATED EXTRACTION",
      "HYDRA // CREDENTIAL STUFFING",
      "METASPLOIT // PAYLOAD STAGED",
      "MASSCAN // EXPOSED PORTS FOUND",
      "BURP INTRUDER // PARAMETER FUZZING",
      "AI EXPLOIT AGENT // 4-MIN BREACH",
      "SHODAN // UNPATCHED SERVER INDEXED",
      "GOBUSTER // HIDDEN ADMIN ROUTE",
    ],
  },
  {
    id: "malware-payloads",
    direction: "left",
    duration: 30,
    className: "text-destructive/80 text-sm md:text-base font-mono font-medium",
    items: [
      "WEB SHELL // PERSISTENT BACKDOOR",
      "RANSOMWARE // VOLUME ENCRYPTION",
      "INFOSTEALER // OAUTH TOKENS STOLEN",
      "CRYPTOJACKER // CPU HIJACKED",
      "JS SKIMMER // CHECKOUT INTERCEPT",
      "REVERSE SHELL // ROOT ACCESS",
      "TROJAN DROPPER // LATERAL MOVEMENT",
      "ZERO-DAY CHAIN // UNMONITORED",
    ],
  },
  {
    id: "system-impact",
    direction: "right",
    duration: 44,
    className: "text-destructive/40 text-xs md:text-sm font-mono",
    items: [
      "PRODUCTION DB EXFILTRATED",
      "IAM CREDENTIALS COMPROMISED",
      "CRITICAL ATTACK PATH OPEN",
      "PRIVILEGE ESCALATION TO ROOT",
      "ZERO LOGGING // BREACH UNDETECTED",
      "SHADOW API EXPOSED",
      "UNPATCHED DEPENDENCY EXPLOITED",
      "TIME-TO-EXPLOIT COMPRESSED",
    ],
  },
];

export function ThreatMarqueeSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const trackRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const tweensRef = React.useRef<gsap.core.Tween[]>([]);

  // Distinct cyber-radar 3D perspective tilt + opposing shield parallax for the Live Attack Surface band
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 26,
    mass: 0.4,
  });
  const rowsRotateX = useTransform(smoothScroll, [0, 0.5, 1], [12, 0, -8]);
  const rowsScale = useTransform(smoothScroll, [0, 0.5, 1], [0.95, 1.02, 0.96]);
  const shieldY = useTransform(smoothScroll, [0, 0.5, 1], [24, 0, -20]);
  const shieldScale = useTransform(smoothScroll, [0, 0.45, 1], [0.95, 1, 0.98]);

  // Pause GSAP marquee tweens when scrolled off-screen to keep idle CPU at 0%
  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        tweensRef.current.forEach((tween) => {
          if (entry?.isIntersecting) tween.resume();
          else tween.pause();
        });
      },
      { rootMargin: "120px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      tweensRef.current = [];
      THREAT_ROWS.forEach((row, index) => {
        const track = trackRefs.current[index];
        if (!track) return;

        const tween =
          row.direction === "left"
            ? gsap.fromTo(
                track,
                { xPercent: 0 },
                {
                  xPercent: -50,
                  duration: row.duration,
                  ease: "none",
                  repeat: -1,
                },
              )
            : gsap.fromTo(
                track,
                { xPercent: -50 },
                {
                  xPercent: 0,
                  duration: row.duration,
                  ease: "none",
                  repeat: -1,
                },
              );

        tweensRef.current.push(tween);
      });
    }, section);

    return () => {
      tweensRef.current = [];
      ctx.revert();
    };
  }, []);

  const handleSlowDown = () => {
    tweensRef.current.forEach((tween) => {
      gsap.to(tween, { timeScale: 0.35, duration: 0.4, ease: "power2.out" });
    });
  };

  const handleResumeSpeed = () => {
    tweensRef.current.forEach((tween) => {
      gsap.to(tween, { timeScale: 1, duration: 0.4, ease: "power2.out" });
    });
  };

  return (
    <section
      id="threats"
      ref={sectionRef}
      onMouseEnter={handleSlowDown}
      onMouseLeave={handleResumeSpeed}
      className="dark relative w-full overflow-hidden border-y border-border bg-background py-24 text-foreground md:py-32"
    >
      {/* Subtle architectural micro-grid behind the threat stream */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-line-grid-subtle opacity-45"
      />

      {/* Breathing crimson danger vignette (pure radial gradient — zero GPU blur cost) */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.45, 0.8, 0.45], scale: [0.94, 1.06, 0.94] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full md:size-[740px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklch, var(--destructive) 22%, transparent) 0%, color-mix(in oklch, var(--destructive) 8%, transparent) 42%, transparent 72%)",
        }}
      />

      {/* Top Micro-Header */}
      <div className="relative z-10 mb-12 flex items-center justify-center gap-2.5 px-4 text-center md:mb-14">
        <span className="relative flex size-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-destructive" />
        </span>
        <span className="font-mono text-xs font-medium uppercase tracking-widest text-destructive">
          LIVE ATTACK SURFACE // UNPRIORITIZED NOISE
        </span>
      </div>

      {/* Marquee Stage (3D tilted perspective + sweeping radar beam) + Centered Prioris Filter Shield */}
      <div
        className="relative w-full"
        style={{ perspective: "1100px" }}
      >
        {/* 4 Counter-Scrolling Red Threat Rows tilted smoothly in 3D space on scroll */}
        <motion.div
          style={{
            rotateX: rowsRotateX,
            scale: rowsScale,
          }}
          className="relative w-full border-t border-border/60 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] will-change-transform"
        >
          {/* Sweeping crimson vertical radar scan beam gliding left -> right across the threat rows */}
          <motion.div
            aria-hidden="true"
            initial={{ x: "-10%" }}
            animate={{ x: ["-10%", "110%"] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-28"
            style={{
              background:
                "linear-gradient(to right, transparent 0%, color-mix(in oklch, var(--destructive) 24%, transparent) 52%, transparent 100%)",
            }}
          >
            <div className="mx-auto h-full w-px bg-destructive/75 shadow-[0_0_18px_color-mix(in_oklch,var(--destructive)_80%,transparent)]" />
          </motion.div>

          {THREAT_ROWS.map((row, rowIndex) => (
            <div
              key={row.id}
              className="relative overflow-hidden border-b border-border/60 py-5 md:py-6"
            >
              <div
                ref={(el) => {
                  trackRefs.current[rowIndex] = el;
                }}
                className="flex w-max will-change-transform"
              >
                {/* Duplicate sequence twice for seamless infinite looping */}
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1}
                    className={cn(
                      "flex shrink-0 items-center gap-6 px-3 whitespace-nowrap",
                      row.className,
                    )}
                  >
                    {row.items.map((item) => (
                      <React.Fragment key={`${row.id}-${dup}-${item}`}>
                        <span>{item}</span>
                        <span
                          aria-hidden="true"
                          className="text-destructive/30"
                        >
                          •
                        </span>
                      </React.Fragment>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Centered Prioris Filter Shield floating above the 3D tilted threat storm */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4">
          <motion.div
            style={{ y: shieldY, scale: shieldScale }}
            className="pointer-events-auto w-full max-w-xl rounded-xl border border-brand-border/60 bg-card/95 p-6 text-center ring-1 ring-brand/25 shadow-[0_28px_70px_-18px_color-mix(in_oklch,var(--background)_95%,transparent),0_0_40px_-14px_color-mix(in_oklch,var(--brand)_35%,transparent)] md:p-8 will-change-transform"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-subtle px-3 py-1 font-mono text-xs text-brand">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
              </span>
              PRIORIS SIGNAL FILTER ACTIVE
            </div>

            <h2 className="mt-4 font-serif text-2xl font-bold leading-[1.18] tracking-tight text-foreground md:text-4xl">
              Thousands of exposures.
              <br />
              <span className="mt-1 inline-block rounded-sm bg-brand px-2 py-0.5 text-brand-foreground">
                One priority engine.
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-md font-sans text-sm leading-relaxed text-muted-foreground md:text-base">
              Automated scanners and AI exploit agents probe your stack every
              minute. Prioris cuts through the red noise to isolate and close
              the critical bugs that actually lead to breach.
            </p>

            {/* Bottom Micro-Metrics */}
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-5 font-mono">
              <div className="flex flex-col items-center">
                <span className="text-sm font-semibold tabular-nums text-destructive">
                  14,280
                </span>
                <span className="mt-0.5 text-[11px] text-muted-foreground">
                  RAW ALERTS
                </span>
              </div>
              <div className="flex flex-col items-center border-x border-border px-2">
                <span className="text-sm font-semibold tabular-nums text-foreground">
                  98.4%
                </span>
                <span className="mt-0.5 text-[11px] text-muted-foreground">
                  NOISE FILTERED
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-sm font-semibold tabular-nums text-brand">
                  3 P1
                </span>
                <span className="mt-0.5 text-[11px] text-muted-foreground">
                  CRITICAL FIXES
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ThreatMarqueeSection;
