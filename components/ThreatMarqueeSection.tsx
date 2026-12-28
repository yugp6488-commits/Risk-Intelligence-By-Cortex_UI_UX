"use client";

import * as React from "react";
import gsap from "gsap";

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

      {/* Marquee Stage + Centered Prioris Filter Overlay */}
      <div className="relative w-full">
        {/* 4 Counter-Scrolling Red Threat Rows */}
        <div className="relative w-full border-t border-border/60 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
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
        </div>

        {/* Centered Prioris Filter Overlay */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4">
          <div className="pointer-events-auto w-full max-w-xl rounded-xl border border-border bg-card/90 p-6 text-center backdrop-blur-xl ring-1 ring-brand/20 shadow-token md:p-8">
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
          </div>
        </div>
      </div>
    </section>
  );
}

export default ThreatMarqueeSection;
