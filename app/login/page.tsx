"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import { PriorisHeroLogo, PriorisLogoMark } from "@/components/PriorisLogoMark";
import {
  AuthTabs,
  Ripple,
  type AuthField,
} from "@/components/ui/modern-animated-sign-in";

type FormData = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const [formData, setFormData] = React.useState<FormData>({
    email: "",
    password: "",
  });
  const [statusMessage, setStatusMessage] = React.useState<string>("");

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    name: keyof FormData,
  ) => {
    setStatusMessage("");
    setFormData((prev) => ({ ...prev, [name]: event.target.value }));
  };

  const handleForgotPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setStatusMessage(
      "Password reset requests are routed through your organization admin or POST /api/v1/auth.",
    );
  };

  const handleGoogleLogin = () => {
    setStatusMessage(
      "SSO / Google OAuth is ready to link once identity provider credentials are configured.",
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(
      `Signed in preview for ${formData.email}. Ready to connect to POST /api/v1/auth/login.`,
    );
  };

  const fields: AuthField[] = [
    {
      label: "Work Email",
      name: "email",
      required: true,
      type: "email",
      placeholder: "you@company.com",
      onChange: (e) => handleInputChange(e, "email"),
    },
    {
      label: "Password",
      name: "password",
      required: true,
      type: "password",
      placeholder: "Enter your password",
      onChange: (e) => handleInputChange(e, "password"),
    },
  ];

  return (
    <main className="grid min-h-screen w-full grid-cols-1 bg-background text-foreground lg:grid-cols-2">
      {/* Left Side: White blueprint grid + Ripple + live beams + animated Prioris logo */}
      <div className="relative hidden overflow-hidden border-r border-border bg-background lg:flex lg:flex-col lg:items-center lg:justify-center">
        {/* Crisp white architectural grid background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-line-grid"
        />

        {/* Soft edge vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_76%_at_50%_50%,transparent_44%,var(--background)_100%)]"
        />

        {/* Concentric animated ripples radiating from the Prioris mark */}
        <Ripple mainCircleSize={210} mainCircleOpacity={0.22} numCircles={7} />

        {/* Live reticle crosshairs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-border"
        />

        {/* Live passing signal beams across the white grid */}
        {[
          { top: "36%", duration: 3.8, delay: 0.2 },
          { top: "50%", duration: 3.1, delay: 1.1 },
          { top: "64%", duration: 4.3, delay: 0.6 },
        ].map((line, i) => (
          <motion.div
            key={`h-beam-${i}`}
            aria-hidden="true"
            style={{ top: line.top }}
            className="pointer-events-none absolute left-0 z-10 h-[1.5px] w-44 bg-gradient-to-r from-transparent via-brand to-transparent opacity-85 will-change-transform"
            initial={{ x: "-180px", opacity: 0 }}
            animate={{ x: ["-180px", "820px"], opacity: [0, 0.9, 0.9, 0] }}
            transition={{
              duration: line.duration,
              delay: line.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
        {[
          { left: "40%", duration: 4.2, delay: 0.4 },
          { left: "60%", duration: 3.6, delay: 1.5 },
        ].map((line, i) => (
          <motion.div
            key={`v-beam-${i}`}
            aria-hidden="true"
            style={{ left: line.left }}
            className="pointer-events-none absolute top-0 z-10 h-44 w-[1.5px] bg-gradient-to-b from-transparent via-brand to-transparent opacity-75 will-change-transform"
            initial={{ y: "-180px", opacity: 0 }}
            animate={{ y: ["-180px", "900px"], opacity: [0, 0.85, 0.85, 0] }}
            transition={{
              duration: line.duration,
              delay: line.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}

        {/* Corner registration marks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-6 top-6 size-4 border-l-2 border-t-2 border-foreground/30"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-6 size-4 border-r-2 border-t-2 border-foreground/30"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-6 size-4 border-b-2 border-l-2 border-foreground/30"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 right-6 size-4 border-b-2 border-r-2 border-foreground/30"
        />

        {/* Animated glowing Prioris P-node emblem centered on the white grid */}
        <div className="relative z-20 flex flex-col items-center">
          <PriorisHeroLogo glow showWordmark />
        </div>

        {/* Bottom subtle security badge */}
        <div className="absolute bottom-7 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card/95 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground shadow-token">
          <ShieldCheck className="size-3.5 text-foreground" aria-hidden="true" />
          <span>Multi-Tenant RBAC · Fail-Closed Auth</span>
        </div>
      </div>

      {/* Right Side: Animated Sign-In Form */}
      <div className="relative flex min-h-screen flex-col justify-between bg-background px-6 py-8 sm:px-10">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to Prioris</span>
          </Link>

          <Link href="/" className="inline-flex items-center gap-2 lg:hidden">
            <PriorisLogoMark className="size-5" />
            <span className="font-sans text-xs font-bold tracking-[0.16em] text-foreground">
              PRIORIS
            </span>
          </Link>
        </div>

        {/* Centered animated form */}
        <div className="my-auto py-12">
          <AuthTabs
            formFields={{
              header: "Welcome back",
              subHeader: "Sign in to your Prioris by Cortex workspace.",
              fields,
              submitButton: "Sign in",
              textVariantButton: "Forgot password?",
              statusMessage,
            }}
            goTo={handleForgotPassword}
            handleSubmit={handleSubmit}
            onGoogleLogin={handleGoogleLogin}
          />
        </div>

        {/* Bottom link */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row">
          <span>
            Need workspace access?{" "}
            <Link
              href="/pricing"
              className="font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-75"
            >
              View plans
            </Link>
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
            PRIORIS // CORTEX SECURITY
          </span>
        </div>
      </div>
    </main>
  );
}
