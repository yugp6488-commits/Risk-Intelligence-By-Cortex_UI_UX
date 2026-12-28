"use client";

import * as React from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

import SlitTypeFaq, { type FaqItem } from "@/components/ui/slit-type-faq";

/**
 * Editable placeholder FAQ items for Prioris.
 * Replace or extend any entry below after reviewing final copy with your team.
 */
const PRIORIS_FAQ_ITEMS: FaqItem[] = [
  {
    question: "How does Prioris prioritize exposures differently from CVSS?",
    category: "Agents & ML",
    answer:
      "Placeholder — Static CVSS scores treat every bug on paper equally. Prioris combines live reachability, attack-path chaining in Neo4j, CISA KEV / EPSS signals, and XGBoost + SHAP scoring to rank P1 to P4 fixes by true production blast radius.",
  },
  {
    question: "What do the five LangGraph agents actually do?",
    category: "Agents & ML",
    answer:
      "Placeholder — Scout discovers assets and ingests scans; Oracle enriches every finding with NVD, EPSS, KEV, and PoC feeds; Vector validates reachability and attack chains; Apex runs ML risk scoring with SHAP justification; Sentinel handles remediation PRs and closure checks.",
  },
  {
    question: "Which scanners and intelligence feeds are supported?",
    category: "Platform",
    answer:
      "Placeholder — Prioris connects SAST (Semgrep), DAST (Nuclei), container & dependency scans (Trivy), and SBOMs (Syft), enriched against NVD, FIRST EPSS, CISA KEV, OSV, GHSA, Exploit-DB, and MITRE ATT&CK.",
  },
  {
    question: "How long does onboarding and first scan setup take?",
    category: "Platform",
    answer:
      "Placeholder — Add your expected setup timeline here once confirmed with the team (e.g., connecting GitHub, cloud roles, and seeing initial prioritized findings within minutes).",
  },
  {
    question: "Can Prioris detect unauthenticated MCP servers and shadow AI?",
    category: "Platform",
    answer:
      "Placeholder — Continuous discovery flags unregistered LLM endpoints, exposed MCP routes, over-scoped RAG tokens, and leaked API credentials across repos, cloud clusters, and live runtime telemetry.",
  },
  {
    question: "How do SHAP explanations help engineering teams move faster?",
    category: "Agents & ML",
    answer:
      "Placeholder — Every prioritized finding exposes the exact features that pushed it into P1 (exposure, exploitability, linked credentials, data reach) so engineers understand and trust what to fix first.",
  },
  {
    question: "How do we get access to the Prioris client dashboard?",
    category: "Pricing & Access",
    answer:
      "Placeholder — Dashboard access is provisioned upon service request or pilot activation. Confirm your waitlist/demo turnaround time here with the team.",
  },
  {
    question: "Can we switch plans or start with a proof-of-value pilot?",
    category: "Pricing & Access",
    answer:
      "Placeholder — Outline your pilot terms, annual discount rules, and upgrade policy between Starter, Professional, and Enterprise plans.",
  },
  {
    question: "Does Prioris support private VPC or Kubernetes deployment?",
    category: "Security",
    answer:
      "Placeholder — Detail your managed cloud enclave vs. self-hosted Docker/Kubernetes deployment options, SSO, RBAC, and HashiCorp Vault support.",
  },
  {
    question: "How is client telemetry encrypted, retained, and isolated?",
    category: "Security",
    answer:
      "Placeholder — Add your final data retention policy, encryption standards, SOC 2 / compliance roadmap, and tenant isolation guarantees here.",
  },
];

export function PriorisFaqSection() {
  const wrapperRef = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  // Scroll-event depth lift & subtle tonal paper shift across the FAQ layer
  const faqY = useTransform(smoothProgress, [0, 0.25, 0.85, 1], [44, 0, 0, -24]);
  const faqScale = useTransform(smoothProgress, [0, 0.22], [0.985, 1]);
  const progressScaleX = useTransform(smoothProgress, [0.1, 0.88], [0, 1]);
  const bgShade = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    ["oklch(0.99 0 0)", "oklch(0.975 0.004 148)", "oklch(0.96 0.007 148)"],
  );

  return (
    <motion.div
      id="faq"
      ref={wrapperRef}
      style={{ backgroundColor: bgShade }}
      className="relative w-full border-b border-border overflow-x-clip"
    >
      {/* Scroll progress hairline pinned cleanly at the top edge while scrolling FAQ */}
      <div className="sticky top-20 z-30 h-px w-full bg-border">
        <motion.div
          style={{ scaleX: progressScaleX, transformOrigin: "left center" }}
          className="h-[2px] w-full -translate-y-px bg-brand"
        />
      </div>

      {/* Scroll-lifted Slit Type FAQ sheet (ticker removed) */}
      <motion.div
        style={{ y: faqY, scale: faqScale }}
        className="will-change-transform"
      >
        <SlitTypeFaq
          items={PRIORIS_FAQ_ITEMS}
          headline={"Questions\nbefore launch"}
          slit={0.36}
          intro="Placeholder questions ready for team review — covering discovery, five-agent scoring, security, and access."
          preset="carbon"
          palette={{
            paper: "transparent",
            ink: "var(--foreground)",
            onInk: "var(--background)",
          }}
          idPrefix="prioris-"
          search
          searchLabel="Search the answers"
          categories={["Platform", "Agents & ML", "Security", "Pricing & Access"]}
          contact={{
            prompt: "Still have a question?",
            label: "Ask Cortex Bot",
            href: "/#cortex-bot",
          }}
          defaultOpen={0}
          copyLinks
          displayFont="var(--font-sans)"
          textFont="var(--font-sans)"
        />
      </motion.div>
    </motion.div>
  );
}

export default PriorisFaqSection;
