"use client";

import * as React from "react";
import gsap from "gsap";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

import { cn } from "@/lib/utils";
import { PriorisHeroLogo } from "@/components/PriorisLogoMark";

type OrbitNode = {
  id: string;
  label: string;
  sublabel: string;
  detail: string;
  ring: "inner" | "outer";
  angleDeg: number;
};

const AGENT_NODES: readonly OrbitNode[] = [
  {
    id: "scout",
    label: "Scout",
    sublabel: "AGENT 01",
    detail: "Discovery & scan ingestion (repos, APIs, cloud, SBOMs)",
    ring: "inner",
    angleDeg: -90,
  },
  {
    id: "oracle",
    label: "Oracle",
    sublabel: "AGENT 02",
    detail: "Threat intel enrichment (NVD, EPSS, KEV, PoCs)",
    ring: "inner",
    angleDeg: -18,
  },
  {
    id: "vector",
    label: "Vector",
    sublabel: "AGENT 03",
    detail: "Reachability & attack-path validation",
    ring: "inner",
    angleDeg: 54,
  },
  {
    id: "apex",
    label: "Apex",
    sublabel: "AGENT 04",
    detail: "ML risk scoring & P1–P4 prioritization (XGBoost + SHAP)",
    ring: "inner",
    angleDeg: 126,
  },
  {
    id: "sentinel",
    label: "Sentinel",
    sublabel: "AGENT 05",
    detail: "Remediation PRs, virtual patches & closure verification",
    ring: "inner",
    angleDeg: 198,
  },
];

const INFRA_NODES: readonly OrbitNode[] = [
  {
    id: "fastapi",
    label: "FastAPI",
    sublabel: "Python 3.12+",
    detail: "Core async backend API, Pydantic v2, Uvicorn, WebSockets & SSE",
    ring: "outer",
    angleDeg: -67.5,
  },
  {
    id: "langgraph",
    label: "LangGraph",
    sublabel: "+ LiteLLM",
    detail: "Multi-agent orchestration & model routing with Guardrails AI",
    ring: "outer",
    angleDeg: -22.5,
  },
  {
    id: "xgboost",
    label: "XGBoost",
    sublabel: "+ SHAP",
    detail: "ML risk prioritization models with feature-level explainability",
    ring: "outer",
    angleDeg: 22.5,
  },
  {
    id: "postgres",
    label: "PostgreSQL 16",
    sublabel: "+ pgvector",
    detail: "Primary transactional store & semantic vector search",
    ring: "outer",
    angleDeg: 67.5,
  },
  {
    id: "neo4j",
    label: "Neo4j",
    sublabel: "Graph DB",
    detail: "Attack-path graph modeling (Neo4j / Apache AGE)",
    ring: "outer",
    angleDeg: 112.5,
  },
  {
    id: "redis",
    label: "Redis + Celery",
    sublabel: "Queues",
    detail: "Low-latency caching & distributed task orchestration",
    ring: "outer",
    angleDeg: 157.5,
  },
  {
    id: "scanners",
    label: "Nuclei · Semgrep",
    sublabel: "Trivy · Syft",
    detail: "SAST, DAST, container scanning & CycloneDX/SPDX SBOM ingestion",
    ring: "outer",
    angleDeg: 202.5,
  },
  {
    id: "infra",
    label: "K8s · Vault · OTel",
    sublabel: "Observability",
    detail: "Docker, Kubernetes, Clerk/Auth0 RBAC, Grafana, Prometheus, Langfuse",
    ring: "outer",
    angleDeg: 247.5,
  },
];

const ALL_NODES = [...AGENT_NODES, ...INFRA_NODES];

type StackBar = {
  id: string;
  label: string;
  direction: "left" | "right";
  duration: number;
  items: readonly string[];
};

const STACK_BARS: readonly StackBar[] = [
  {
    id: "frontend",
    label: "Frontend",
    direction: "left",
    duration: 28,
    items: [
      "Next.js 15 (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "shadcn/ui",
      "Motion",
      "GSAP",
      "WebGL Glyph Shader",
      "Lucide Icons",
      "Geist & Zilla Slab",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    direction: "right",
    duration: 40,
    items: [
      "Python 3.12+",
      "FastAPI",
      "Pydantic v2",
      "Uvicorn",
      "WebSockets / SSE",
      "PostgreSQL 16 + pgvector",
      "Neo4j / Apache AGE",
      "Redis + Celery / Temporal",
      "Semgrep (SAST)",
      "Nuclei (DAST)",
      "Trivy",
      "Syft (CycloneDX / SPDX)",
      "Clerk / Auth0 (RBAC)",
      "HashiCorp Vault",
      "OpenTelemetry",
      "Grafana",
      "Prometheus",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
    ],
  },
  {
    id: "ml",
    label: "ML & Intel",
    direction: "left",
    duration: 46,
    items: [
      "LangGraph",
      "LiteLLM",
      "Scout Agent",
      "Oracle Agent",
      "Vector Agent",
      "Apex Agent",
      "Sentinel Agent",
      "XGBoost",
      "LightGBM",
      "scikit-learn",
      "SHAP Explainability",
      "Guardrails AI",
      "Promptfoo",
      "Garak",
      "Langfuse",
      "CVE",
      "CVSS v3.1 / v4.0",
      "EPSS",
      "CISA KEV",
      "CWE / CPE / SSVC",
      "CSAF / VEX",
      "MITRE ATT&CK / CAPEC",
      "NVD (NIST)",
      "OSV / GHSA",
      "Exploit-DB",
      "GreyNoise · OTX · Shodan",
    ],
  },
];

function polarToPercent(angleDeg: number, radiusPct: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: 50 + radiusPct * Math.cos(rad),
    y: 50 + radiusPct * Math.sin(rad),
  };
}

export function TechStackSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const trackRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const sweepRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const tweensRef = React.useRef<gsap.core.Tween[]>([]);
  const manualPickRef = React.useRef(false);
  const [selectedNode, setSelectedNode] = React.useState<OrbitNode>(
    AGENT_NODES[0]!,
  );

  // Extended pinned scroll walkthrough cycling through the 5 LangGraph agents
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });
  const progressScaleX = useTransform(smoothScroll, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (manualPickRef.current) return;
    const idx = Math.min(
      AGENT_NODES.length - 1,
      Math.max(0, Math.floor(latest * AGENT_NODES.length)),
    );
    const nextAgent = AGENT_NODES[idx]!;
    if (selectedNode.id !== nextAgent.id) {
      setSelectedNode(nextAgent);
    }
  });

  const handleSelectNode = (node: OrbitNode) => {
    manualPickRef.current = true;
    setSelectedNode(node);
    window.setTimeout(() => {
      manualPickRef.current = false;
    }, 1400);
  };

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      tweensRef.current = [];

      STACK_BARS.forEach((bar, index) => {
        const track = trackRefs.current[index];
        if (track) {
          const tween =
            bar.direction === "left"
              ? gsap.fromTo(
                track,
                { xPercent: 0 },
                {
                  xPercent: -50,
                  duration: bar.duration,
                  ease: "none",
                  repeat: -1,
                },
              )
              : gsap.fromTo(
                track,
                { xPercent: -50 },
                {
                  xPercent: 0,
                  duration: bar.duration,
                  ease: "none",
                  repeat: -1,
                },
              );
          tweensRef.current.push(tween);
        }

        const sweep = sweepRefs.current[index];
        if (sweep) {
          gsap.fromTo(
            sweep,
            { xPercent: -100 },
            {
              xPercent: 320,
              duration: 5 + index * 1.4,
              delay: index * 0.6,
              ease: "none",
              repeat: -1,
            },
          );
        }
      });
    }, section);

    return () => {
      tweensRef.current = [];
      ctx.revert();
    };
  }, []);

  // Pause GSAP rolling bars when scrolled off-screen to avoid wasting CPU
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

  const handleSlow = () => {
    tweensRef.current.forEach((t) =>
      gsap.to(t, { timeScale: 0.35, duration: 0.35, ease: "power2.out" }),
    );
  };

  const handleResume = () => {
    tweensRef.current.forEach((t) =>
      gsap.to(t, { timeScale: 1, duration: 0.35, ease: "power2.out" }),
    );
  };

  const INNER_R = 29;
  const OUTER_R = 47;

  const innerCoords = AGENT_NODES.map((n) =>
    polarToPercent(n.angleDeg, INNER_R),
  );
  const outerCoords = INFRA_NODES.map((n) =>
    polarToPercent(n.angleDeg, OUTER_R),
  );

  return (
    <section
      id="tech-stack"
      ref={sectionRef}
      className="relative h-[300vh] w-full border-b border-border bg-background text-foreground"
    >
      <div className="sticky top-20 flex min-h-[calc(100vh-5rem)] w-full flex-col justify-between overflow-hidden bg-background">
        {/* Top scroll progress hairline */}
        <div className="absolute inset-x-0 top-0 z-30 h-px bg-border">
          <motion.div
            style={{ scaleX: progressScaleX, transformOrigin: "left center" }}
            className="h-[2px] w-full -translate-y-px bg-brand"
          />
        </div>

        {/* Layer Header (compact height) */}
        <div className="relative z-10 px-6 pt-8 pb-3 text-center md:px-10 md:pt-10 md:pb-4">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.26em] text-muted-foreground">
            04 // Tech Stack
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Built on the{" "}
            <span className="inline-block rounded-sm bg-brand px-2.5 py-0.5 text-brand-foreground">
              Prioris stack.
            </span>
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Scroll to step through the five autonomous LangGraph agents orbiting
            the Prioris engine.
          </p>
        </div>

        {/* Star-Pattern Rotating Orbit Stage — Green grid strictly localized around the logo & edges */}
        <div className="relative z-10 px-4 py-2 md:px-10">
          <div className="orbit-stage relative mx-auto hidden aspect-square w-full max-w-[440px] md:block">
            {/* Localized light-green tinted shade + small 18px grid strictly framing the logo region */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(circle_at_50%_50%,var(--brand-subtle)_0%,transparent_68%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 bg-line-grid-sm [mask-image:radial-gradient(circle_at_50%_50%,black_32%,transparent_70%)]"
            />

            {/* Center Core: Clean Prioris Main Logo (no pulsing green dots, no expensive backdrop blur) */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <div className="absolute size-36 rounded-full border border-border bg-card shadow-token" />
              <div className="relative scale-[0.42]">
                <PriorisHeroLogo showWordmark showPulse={false} />
              </div>
            </div>

            {/* Inner  Ring: 5-Point Agent Star (CW, text stays upright) */}
            <div className="orbit-cw pointer-events-none absolute inset-0">
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 size-full overflow-visible"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r={INNER_R}
                  fill="none"
                  stroke="var(--foreground)"
                  strokeOpacity="0.16"
                  strokeWidth="0.24"
                  strokeDasharray="1.1 1.1"
                />
                {innerCoords.map((pt, i) => {
                  const nextStar = innerCoords[(i + 2) % innerCoords.length]!;
                  return (
                    <line
                      key={`star-${i}`}
                      x1={pt.x}
                      y1={pt.y}
                      x2={nextStar.x}
                      y2={nextStar.y}
                      stroke="var(--foreground)"
                      strokeOpacity="0.16"
                      strokeWidth="0.2"
                    />
                  );
                })}
              </svg>

              {AGENT_NODES.map((node) => {
                const pos = polarToPercent(node.angleDeg, INNER_R);
                const isActive = selectedNode.id === node.id;

                return (
                  <div
                    key={node.id}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    className="pointer-events-auto absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="orbit-counter-cw">
                      <button
                        type="button"
                        onClick={() => handleSelectNode(node)}
                        onMouseEnter={() => handleSelectNode(node)}
                        className={cn(
                          "cursor-pointer rounded-md border px-2.5 py-1.5 text-center transition-colors shadow-token",
                          isActive
                            ? "border-foreground bg-card ring-1 ring-brand"
                            : "border-brand-border bg-card hover:border-foreground",
                        )}
                      >
                        <span className="block whitespace-nowrap font-sans text-[11px] font-semibold text-foreground">
                          {node.label}
                        </span>
                        <span className="block whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.14em] text-muted-foreground">
                          {node.sublabel}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Outer Counter-Rotating Ring: 8 Infrastructure Nodes (CCW,  stays upright) */}
            <div className="orbit-ccw pointer-events-none absolute inset-0">
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 size-full overflow-visible"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r={OUTER_R}
                  fill="none"
                  stroke="var(--foreground)"
                  strokeOpacity="0.18"
                  strokeWidth="0.22"
                  strokeDasharray="1.4 1.4"
                />
                {outerCoords.map((pt, i) => (
                  <line
                    key={`spoke-${i}`}
                    x1="50"
                    y1="50"
                    x2={pt.x}
                    y2={pt.y}
                    stroke="var(--foreground)"
                    strokeOpacity="0.08"
                    strokeWidth="0.16"
                  />
                ))}
              </svg>

              {INFRA_NODES.map((node) => {
                const pos = polarToPercent(node.angleDeg, OUTER_R);
                const isActive = selectedNode.id === node.id;

                return (
                  <div
                    key={node.id}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    className="pointer-events-auto absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="orbit-counter-ccw">
                      <button
                        type="button"
                        onClick={() => handleSelectNode(node)}
                        onMouseEnter={() => handleSelectNode(node)}
                        className={cn(


                          "cursor-pointer rounded-md border px-2.5 py-1.5 text-center transition-colors shadow-token",
                          isActive
                            ? "border-foreground bg-card ring-1 ring-brand"
                            : "border-border bg-card hover:border-foreground/60",
                        )}
                      >
                        <span className="block whitespace-nowrap font-sans text-[11px] font-semibold text-foreground">
                          {node.label}
                        </span>
                        <span className="block whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.14em] text-muted-foreground">
                          {node.sublabel}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Fallback: Compact localized grid behind logo + 2-column pills */}
          <div className="relative mx-auto flex max-w-md flex-col items-center gap-6 md:hidden">
            <div className="relative flex size-40 items-center justify-center rounded-full border border-border bg-card/90 backdrop-blur-md shadow-token">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-8 -z-10 bg-line-grid-sm [mask-image:radial-gradient(circle_at_50%_50%,black_30%,transparent_72%)]"
              />
              <div className="scale-[0.4]">
                <PriorisHeroLogo showWordmark showPulse={false} />
              </div>
            </div>
            <div className="grid w-full grid-cols-2 gap-2">
              {ALL_NODES.map((node) => {
                const isActive = selectedNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => handleSelectNode(node)}
                    className={cn(
                      "cursor-pointer rounded-md border px-3 py-2 text-left transition-colors",
                      isActive
                        ? "border-foreground bg-card ring-1 ring-brand"
                        : "border-border bg-card/90",
                    )}
                  >
                    <span className="block font-sans text-xs font-semibold text-foreground">
                      {node.label}
                    </span>
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                      {node.sublabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compact Active Node Readout */}
          <div className="mx-auto mt-6 max-w-2xl rounded-md border border-border bg-card px-4 py-2.5 text-center shadow-token">
            <span className="mr-2 inline-block rounded-sm bg-brand px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-foreground">
              {selectedNode.label}
            </span>
            <span className="font-sans text-xs text-muted-foreground sm:text-sm">
              {selectedNode.detail}
            </span>
          </div>
        </div>

        {/* Bottom 3 Spaced Auto-Scrolling Rolling Stack Bars (Frontend / Backend / ML & Intel) */}
        <div
          onMouseEnter={handleSlow}
          onMouseLeave={handleResume}
          className="relative z-10 space-y-3 border-t border-border bg-muted/30 px-4 py-5 md:px-10 md:py-6"
        >
          {STACK_BARS.map((bar, barIndex) => (
            <div
              key={bar.id}
              className="relative flex items-stretch overflow-hidden rounded-md border border-border bg-card shadow-token"
            >
              {/* Animated auto-line sweeping from left edge across the bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden"
              >
                <div
                  ref={(el) => {
                    sweepRefs.current[barIndex] = el;
                  }}
                  className="h-full w-1/3 bg-gradient-to-r from-transparent via-brand to-transparent"
                />
              </div>

              {/* Fixed Left Category Label */}
              <div className="relative z-10 flex w-28 shrink-0 items-center border-r border-border bg-muted/50 px-4 py-3 sm:w-32 md:px-5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground">
                  {bar.label}
                </span>
              </div>

              {/* Rolling Marquee Window */}
              <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_94%,transparent)]">
                <div
                  ref={(el) => {
                    trackRefs.current[barIndex] = el;
                  }}
                  className="flex w-max items-center py-3 will-change-transform"
                >
                  {[0, 1].map((dup) => (
                    <div
                      key={dup}
                      aria-hidden={dup === 1}
                      className="flex shrink-0 items-center gap-5 px-3 whitespace-nowrap"
                    >
                      {bar.items.map((item) => (
                        <React.Fragment key={`${bar.id}-${dup}-${item}`}>
                          <span className="font-mono text-xs font-medium text-foreground/85">
                            {item}
                          </span>
                          <span
                            aria-hidden="true"
                            className="text-foreground/25"
                          >
                            /
                          </span>
                        </React.Fragment>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStackSection;
