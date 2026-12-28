"use client";

import { Navbar } from "@/components/Navbar";
import { PriorisFooter } from "@/components/PriorisFooter";
import { Pricing, type PricingPlan } from "@/components/ui/pricing";

const PRIORIS_PLANS: PricingPlan[] = [
  {
    name: "STARTER",
    price: "149",
    yearlyPrice: "119",
    period: "per month",
    features: [
      "Up to 10 connected repos & APIs",
      "Scout & Oracle ingestion agents",
      "Semgrep, Nuclei & Trivy scan feeds",
      "CVE, EPSS & CISA KEV enrichment",
      "P1–P4 prioritization dashboard",
      "48-hour guided support",
    ],
    description: "Built for lean teams securing early AI & web stacks",
    buttonText: "Start Free Trial",
    href: "/#cortex-bot",
    isPopular: false,
  },
  {
    name: "PROFESSIONAL",
    price: "399",
    yearlyPrice: "319",
    period: "per month",
    features: [
      "Unlimited repos, cloud & AI endpoints",
      "All 5 LangGraph agents (incl. Sentinel PRs)",
      "XGBoost + SHAP risk explanations",
      "Neo4j attack-path graph validation",
      "Syft CycloneDX / SPDX SBOM pipelines",
      "Full API, WebSockets & Slack/Jira alerts",
      "24-hour priority response",
    ],
    description: "Ideal for growing security & engineering organizations",
    buttonText: "Launch Prioris",
    href: "/#cortex-bot",
    isPopular: true,
  },
  {
    name: "ENTERPRISE",
    price: "999",
    yearlyPrice: "799",
    period: "per month",
    features: [
      "Everything in Professional",
      "Dedicated VPC / self-hosted K8s deploy",
      "SSO / SAML, RBAC & HashiCorp Vault",
      "Guardrails AI, Promptfoo & Garak suites",
      "Custom GreyNoise, OTX & Shodan feeds",
      "OpenTelemetry, Grafana & Langfuse export",
      "Dedicated security architect & 1-hour SLA",
    ],
    description: "For regulated teams with custom scale and compliance needs",
    buttonText: "Request Custom Access",
    href: "/#cortex-bot",
    isPopular: false,
  },
];

const PRICING_NOTES = [
  {
    label: "DEPLOYMENT",
    title: "Cloud or self-hosted Kubernetes",
    body: "Run Prioris inside our managed enclave or deploy Docker / Helm charts directly into your private VPC.",
  },
  {
    label: "DASHBOARD ACCESS",
    title: "Provisioned on service request",
    body: "Every client receives a dedicated dark-cockpit workspace with attack chains, proofs, and live triage queues.",
  },
  {
    label: "BILLING FLEXIBILITY",
    title: "Annual discount & custom pilots",
    body: "Switch to annual billing anytime to save 20%, or talk to our team for proof-of-value pilots before committing.",
  },
];

export default function PricingPage() {
  return (
    <main id="top" className="relative min-h-screen bg-background">
      {/* Shared edge-aligned Navbar (auto-highlights Pricing) */}
      <Navbar revealed />

      {/* Main Pricing Band over subtle architectural grid */}
      <section className="relative border-b border-border pt-24 pb-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-line-grid-subtle opacity-65 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_25%,transparent_100%)]"
        />
        <div className="relative z-10">
          <Pricing
            plans={PRIORIS_PLANS}
            eyebrow="PRICING // PRIORIS BY CORTEX"
            title="Simple, Transparent Pricing"
            description={
              "Choose the coverage that matches your AI attack surface.\nAll plans include continuous discovery, explainable scoring, and access to the Prioris client dashboard."
            }
          />
        </div>
      </section>

      {/* Architectural Notes Strip */}
      <section className="border-b border-border bg-muted/35">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {PRICING_NOTES.map((note) => (
            <div key={note.label} className="px-6 py-10 md:px-8">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                {note.label}
              </p>
              <h2 className="mt-3 font-serif text-xl font-bold tracking-tight text-foreground">
                {note.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {note.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Consistent Prioris Footer */}
      <PriorisFooter />
    </main>
  );
}
