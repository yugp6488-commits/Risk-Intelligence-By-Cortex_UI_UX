"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Bot } from "lucide-react";

import { cn } from "@/lib/utils";
import { PriorisLogoMark } from "@/components/PriorisLogoMark";

const NAV_LINKS = [
  { label: "Platform", href: "#platform" },
  { label: "Solutions", href: "#solutions" },
  { label: "Why Prioris", href: "#why-prioris" },
  { label: "Resources", href: "#resources" },
  { label: "Company", href: "#company" },
  { label: "Pricing", href: "#pricing" },
] as const;

type NavbarProps = {
  revealed?: boolean;
};

export function Navbar({ revealed = true }: NavbarProps) {
  const [active, setActive] = React.useState<string>("Solutions");

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={revealed ? { y: 0, opacity: 1 } : { y: -18, opacity: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-40 h-20 border-b border-border/80 bg-background/80 px-6 backdrop-blur-md md:px-10"
    >
      <div className="relative flex h-full w-full items-center justify-between gap-4">
        {/* Left edge: Prioris by Cortex */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-foreground transition-opacity hover:opacity-80"
        >
          <PriorisLogoMark className="size-6" />
          <span className="inline-flex items-baseline gap-2">
            <span className="font-sans text-sm font-bold tracking-[0.16em] text-foreground">
              PRIORIS
            </span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              by Cortex
            </span>
          </span>
        </Link>

        {/* Center: Separate clean navigation options with crisp underline indicator */}
        <nav
          aria-label="Primary navigation"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-5 rounded-full border border-border bg-card/90 px-5 py-2 backdrop-blur-md shadow-token lg:flex xl:gap-6 xl:px-6"
        >
          {NAV_LINKS.map((item) => {
            const isActive = active === item.label;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setActive(item.label)}
                className={cn(
                  "relative whitespace-nowrap py-1 text-sm font-medium transition-colors",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-foreground transition-transform duration-200 origin-left",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right edge: Log in (with Cortex Bot guide option tucked directly underneath) & Launch Prioris */}
        <div className="flex shrink-0 items-center gap-4 sm:gap-5">
          <div className="relative flex flex-col items-end">
            <Link
              href="#login"
              className="whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Log in
            </Link>
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.94 }}
              animate={
                revealed
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: -6, scale: 0.94 }
              }
              transition={{
                duration: 0.5,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute right-0 top-full mt-3"
            >
              <Link
                href="#cortex-bot"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-card/95 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-foreground backdrop-blur-md transition-colors hover:border-brand hover:bg-brand-subtle shadow-token"
              >
                <span className="size-1.5 rounded-full bg-brand" />
                <Bot className="size-3 text-foreground" aria-hidden="true" />
                <span>Cortex Bot</span>
              </Link>
            </motion.div>
          </div>
          <Link
            href="#launch"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-4 py-2 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90"
          >
            Launch Prioris
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
