"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowUpRight, Bot } from "lucide-react";

import { cn } from "@/lib/utils";
import { PriorisLogoMark } from "@/components/PriorisLogoMark";

const NAV_LINKS = [
  { label: "Platform", href: "/#platform" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Why Prioris", href: "/#why-prioris" },
  { label: "Resources", href: "/#tech-stack" },
  { label: "Company", href: "/#footer" },
  { label: "Pricing", href: "/pricing" },
] as const;

type NavbarProps = {
  revealed?: boolean;
};

export function Navbar({ revealed = true }: NavbarProps) {
  const pathname = usePathname();
  const [active, setActive] = React.useState<string>(
    pathname === "/pricing" ? "Pricing" : "Solutions",
  );

  React.useEffect(() => {
    if (pathname === "/pricing") {
      setActive("Pricing");
    }
  }, [pathname]);

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={revealed ? { y: 0, opacity: 1 } : { y: -18, opacity: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-40 h-20 border-b border-border/80 bg-background/92 px-6 backdrop-blur-sm md:px-10"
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
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 rounded-full border border-border bg-card/95 px-6 py-2 shadow-token xl:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/pricing"
                ? pathname === "/pricing"
                : active === item.label && pathname !== "/pricing";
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

        {/* Right edge: Cortex Bot, Log in & Launch Prioris */}
        <div className="flex shrink-0 items-center gap-4 sm:gap-5">
          <motion.div
            initial={{ opacity: 0, x: -6, scale: 0.96 }}
            animate={
              revealed
                ? { opacity: 1, x: 0, scale: 1 }
                : { opacity: 0, x: -6, scale: 0.96 }
            }
            transition={{
              duration: 0.45,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Link
              href="/#cortex-bot"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-foreground transition-colors hover:border-brand hover:bg-brand-subtle shadow-token"
            >
              <span className="size-1.5 rounded-full bg-brand" />
              <Bot className="size-3 text-foreground" aria-hidden="true" />
              <span>Cortex Bot</span>
            </Link>
          </motion.div>
          <Link
            href="/#login"
            className="whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Log in
          </Link>
          <Link
            href="/pricing"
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
