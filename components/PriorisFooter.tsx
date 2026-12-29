"use client";

import TicketStubFooter, {
  type StubLink,
  type StubLinkGroup,
} from "@/components/ui/ticket-stub-footer";

/**
 * Team-configurable Prioris footer wrapper.
 * After discussing final copy, URLs, legal entities, and future mid-page
 * sections with your team, edit only the arrays and text below—the
 * TicketStubFooter engine in `components/ui/ticket-stub-footer.tsx` stays untouched.
 */

const FOOTER_SECTIONS: StubLink[] = [
  { label: "Intro", href: "/#top" },
  { label: "Architecture", href: "/#platform" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Dashboard", href: "/#solutions" },
  { label: "Cortex Bot", href: "/#cortex-bot" },
  { label: "Threat Surface", href: "/#threats" },
  { label: "Tech Stack", href: "/#tech-stack" },
  { label: "FAQ", href: "/#faq" },
  { label: "Pricing", href: "/pricing" },
];

const FOOTER_LINK_GROUPS: StubLinkGroup[] = [
  {
    title: "Connect us",
    links: [
      { label: "LinkedIn", href: "#" },
      { label: "About Cortex", href: "#" },
      { label: "GitHub", href: "#" },
      { label: "Microsoft Teams", href: "#" },
      { label: "Instagram", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Security & Trust (TBD)", href: "#" },
      { label: "Docs (TBD)", href: "#" },
      { label: "Pricing", href: "/pricing" },
      { label: "X / Twitter (TBD)", href: "#" },
      { label: "Contact (TBD)", href: "#" },
    ],
  },
];

const FOOTER_EYEBROW = [
  "AI exposures scale faster than manual triage",
  "5 autonomous LangGraph agents on watch",
  "Prioritize blast radius, not paper scores",
];

export function PriorisFooter() {
  return (
    <div id="footer" className="dark w-full border-t border-border bg-background">
      <TicketStubFooter
        brand="Prioris"
        wordmark="Prioris"
        company="Cortex Security — Prioris"
        year={2026}
        sections={FOOTER_SECTIONS}
        defaultSection={0}
        eyebrow={FOOTER_EYEBROW}
        headline={["Prioritize exposures.", "Lock the surface."]}
        description="Connect repos, cloud, APIs, and AI agents—Prioris validates real attack chains and ranks what matters first while your security team stays in control."
        cta={{ label: "Request Access", href: "#cortex-bot" }}
        linkGroups={FOOTER_LINK_GROUPS}
        statusLabels={["Active", "Paused"]}
        statusCaption="Cortex Engine"
        defaultActive
        count={1428042}
        countLabel="Exposures Triaged"
        rate={1.4}
        blurb="Continuous ingestion from Semgrep, Nuclei, Trivy, Syft, NVD, EPSS, and CISA KEV. Five LangGraph agents enrich context, validate attack paths, and rank P1 to P4 fixes with XGBoost and SHAP."
        legal={[
          { label: "All rights reserved" },
          { label: "Terms of use", href: "#" },
          { label: "Privacy Policy", href: "#" },
        ]}
        background="var(--background)"
        ink="var(--foreground)"
        muted="var(--muted-foreground)"
        accent="var(--brand)"
        accentDeep="color-mix(in oklch, var(--brand) 76%, oklch(0 0 0))"
        accentInk="var(--brand-foreground)"
        fontSans="var(--font-sans)"
        fontSerif="var(--font-serif)"
        fontMono="var(--font-mono)"
        serifWeight={700}
        halftone
      />
    </div>
  );
}

export default PriorisFooter;
