"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Check, Star } from "lucide-react";
import confetti from "canvas-confetti";
import NumberFlow from "@number-flow/react";

import { buttonVariants } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

export interface PricingPlan {
  name: string;
  price: string;
  yearlyPrice: string;
  period: string;
  features: string[];
  description: string;
  buttonText: string;
  href: string;
  isPopular: boolean;
}

export interface PricingProps {
  plans: PricingPlan[];
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function Pricing({
  plans,
  eyebrow = "PRICING // PRIORIS BY CORTEX",
  title = "Simple, Transparent Pricing",
  description = "Choose the plan that fits your attack surface.\nEvery tier includes continuous AI exposure discovery, priority scoring, and guided support.",
}: PricingProps) {
  const [isMonthly, setIsMonthly] = React.useState(true);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const switchRef = React.useRef<HTMLButtonElement>(null);

  const handleToggle = (checked: boolean) => {
    setIsMonthly(!checked);
    if (checked && switchRef.current) {
      const rect = switchRef.current.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      confetti({
        particleCount: 55,
        spread: 65,
        origin: {
          x: x / window.innerWidth,
          y: y / window.innerHeight,
        },
        colors: ["#5fe08c", "#16a34a", "#171717", "#a3a3a3"],
        ticks: 200,
        gravity: 1.15,
        decay: 0.94,
        startVelocity: 30,
        shapes: ["circle"],
      });
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16 md:px-10 md:py-20">
      {/* Header */}
      <div className="mx-auto mb-12 max-w-2xl space-y-4 text-center">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.26em] text-muted-foreground">
          {eyebrow}
        </p>
        <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl">
          {title}
        </h1>
        <p className="whitespace-pre-line font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
      </div>

      {/* Billing Cycle Toggle */}
      <div className="mb-14 flex items-center justify-center gap-3">
        <span
          className={cn(
            "text-sm font-medium transition-colors",
            isMonthly ? "text-foreground" : "text-muted-foreground",
          )}
        >
          Monthly
        </span>
        <Label className="inline-flex cursor-pointer items-center">
          <Switch
            ref={switchRef}
            checked={!isMonthly}
            onCheckedChange={handleToggle}
            aria-label="Toggle annual billing"
          />
        </Label>
        <span
          className={cn(
            "text-sm font-medium transition-colors",
            !isMonthly ? "text-foreground" : "text-muted-foreground",
          )}
        >
          Annual billing{" "}
          <span className="ml-1 inline-block rounded-sm border border-brand-border bg-brand-subtle px-1.5 py-0.5 font-mono text-[10px] font-semibold text-foreground">
            Save 20%
          </span>
        </span>
      </div>

      {/* 3-Column Tilted Pricing Grid */}
      <div
        className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-4"
        style={{ perspective: "1200px" }}
      >
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ y: 40, opacity: 0 }}
            whileInView={
              isDesktop
                ? {
                    y: plan.isPopular ? -18 : 0,
                    opacity: 1,
                    x: index === 2 ? -18 : index === 0 ? 18 : 0,
                    scale: index === 0 || index === 2 ? 0.95 : 1.0,
                    rotateY: index === 0 ? 6 : index === 2 ? -6 : 0,
                  }
                : { y: 0, opacity: 1 }
            }
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              type: "spring",
              stiffness: 110,
              damping: 26,
              delay: index * 0.08,
              opacity: { duration: 0.45 },
            }}
            className={cn(
              "relative flex flex-col rounded-2xl border bg-card p-6 text-center shadow-token lg:p-7",
              plan.isPopular
                ? "z-10 border-2 border-foreground ring-1 ring-brand/60 shadow-[0_24px_60px_-22px_color-mix(in_oklch,var(--brand)_42%,transparent)]"
                : "z-0 border-border md:mt-6",
              index === 0 && "md:origin-right",
              index === 2 && "md:origin-left",
            )}
          >
            {plan.isPopular && (
              <div className="absolute right-0 top-0 inline-flex items-center gap-1 rounded-bl-xl rounded-tr-[14px] bg-brand px-3 py-1 text-brand-foreground">
                <Star className="size-3.5 fill-current" aria-hidden="true" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider">
                  Popular
                </span>
              </div>
            )}

            <div className="flex flex-1 flex-col">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {plan.name}
              </p>

              <div className="mt-6 flex items-baseline justify-center gap-x-1.5">
                <span className="font-sans text-5xl font-bold tracking-tight text-foreground tabular-nums">
                  <NumberFlow
                    value={
                      isMonthly ? Number(plan.price) : Number(plan.yearlyPrice)
                    }
                    format={{
                      style: "currency",
                      currency: "USD",
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    }}
                    transformTiming={{
                      duration: 500,
                      easing: "ease-out",
                    }}
                    willChange
                    className="tabular-nums"
                  />
                </span>
                {plan.period !== "Next 3 months" && (
                  <span className="font-mono text-xs font-medium tracking-wide text-muted-foreground">
                    / {plan.period}
                  </span>
                )}
              </div>

              <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                {isMonthly ? "billed monthly" : "billed annually"}
              </p>

              <ul className="mt-6 flex flex-1 flex-col gap-2.5 text-left text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-sm bg-brand-subtle text-foreground border border-brand-border">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span className="text-foreground/85">{feature}</span>
                  </li>
                ))}
              </ul>

              <hr className="my-6 w-full border-border" />

              <Link
                href={plan.href}
                className={cn(
                  buttonVariants({
                    variant: plan.isPopular ? "brand" : "outline",
                  }),
                  "h-11 w-full rounded-lg text-sm font-semibold tracking-tight transition-all duration-200",
                  !plan.isPopular &&
                    "hover:border-brand-border hover:bg-brand-subtle hover:text-foreground",
                )}
              >
                {plan.buttonText}
              </Link>

              <p className="mt-4 font-sans text-xs leading-5 text-muted-foreground">
                {plan.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Pricing;
