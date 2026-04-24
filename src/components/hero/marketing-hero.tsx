"use client";

import {
  ArrowRight,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { gsap } from "gsap";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { ButtonLink, Container } from "@/components/ui";

const heroEase = [0.16, 1, 0.3, 1] as const;

const systemSignals = [
  { label: "Capture", value: "Lead identified" },
  { label: "Nurture", value: "Follow-up triggered" },
  { label: "Convert", value: "Handoff tracked" },
];

export function MarketingHero() {
  return (
    <section className="relative isolate overflow-hidden bg-background py-20 sm:py-24 lg:py-28">
      <HeroGridBackground />

      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/20 blur-[120px] sm:h-[30rem] sm:w-[30rem] lg:left-[64%]" />
      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-72 w-72 rounded-full bg-primary/10 blur-[110px]" />

      <Container className="grid gap-14 lg:grid-cols-[0.98fr_1.02fr] lg:items-center">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.68, ease: heroEase }}
            className="text-sm font-semibold uppercase tracking-[0.18em] text-primary"
          >
            Client acquisition, engineered
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.76, ease: heroEase }}
            className="mt-5 text-4xl font-semibold leading-[1.04] text-white sm:text-5xl lg:text-6xl"
          >
            Your business doesn&apos;t need another website.
            <span className="block text-white/82">
              It needs a system that brings you clients.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.72, ease: heroEase }}
            className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl sm:leading-9"
          >
            Most websites stop when someone lands on the page. We install the
            connected path after that moment - capture, CRM, follow-up, and
            conversion working as one engine.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.7, ease: heroEase }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink
              href="/contact"
              className="h-12 shadow-[0_0_34px_rgb(59_130_246_/_30%)] hover:shadow-[0_0_46px_rgb(59_130_246_/_52%)]"
            >
              Get Free Audit
            </ButtonLink>
            <ButtonLink href="/system" variant="secondary" className="h-12">
              View System
            </ButtonLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.28, duration: 0.82, ease: heroEase }}
        >
          <AcquisitionStoryVisual />
        </motion.div>
      </Container>
    </section>
  );
}

function HeroGridBackground() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = gridRef.current;

    if (!root) {
      return;
    }

    const context = gsap.context(() => {
      gsap.to(".hero-grid-line-x", {
        xPercent: 100,
        duration: 34,
        ease: "none",
        repeat: -1,
        stagger: 1.4,
      });

      gsap.to(".hero-grid-line-y", {
        yPercent: 100,
        duration: 40,
        ease: "none",
        repeat: -1,
        stagger: 1.8,
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <div ref={gridRef} className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255_/_0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(circle_at_center,black,transparent_72%)]" />
      {[0, 1, 2].map((line) => (
        <span
          key={`x-${line}`}
          className="hero-grid-line-x absolute left-[-40%] h-px w-1/2 bg-gradient-to-r from-transparent via-primary/35 to-transparent"
          style={{ top: `${24 + line * 22}%` }}
        />
      ))}
      {[0, 1].map((line) => (
        <span
          key={`y-${line}`}
          className="hero-grid-line-y absolute top-[-40%] h-1/2 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent"
          style={{ left: `${54 + line * 18}%` }}
        />
      ))}
    </div>
  );
}

function AcquisitionStoryVisual() {
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = visualRef.current;

    if (!root) {
      return;
    }

    const context = gsap.context(() => {
      gsap.to(".system-pulse-line", {
        xPercent: 120,
        duration: 8,
        ease: "none",
        repeat: -1,
        stagger: 0.9,
      });

      gsap.to(".system-node", {
        boxShadow: "0 0 34px rgba(59, 130, 246, 0.34)",
        duration: 2.4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.32,
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <div
      ref={visualRef}
      className="relative mx-auto w-full max-w-[36rem] overflow-hidden rounded-lg border border-white/10 bg-[#0A0A0A] p-4 shadow-[0_24px_90px_rgb(0_0_0_/_45%)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_15%,rgb(59_130_246_/_0.28),transparent_30%),linear-gradient(rgb(255_255_255_/_0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.04)_1px,transparent_1px)] bg-[size:auto,54px_54px,54px_54px]" />
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-primary/[0.10]" />

      <div className="relative rounded-lg border border-white/10 bg-background/70 p-5 backdrop-blur-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Current leak
            </p>
            <p className="mt-2 text-2xl font-semibold text-white">
              Interest is created, then left unmanaged.
            </p>
          </div>
          <XCircle className="size-8 shrink-0 text-red-300/80" aria-hidden="true" />
        </div>

        <div className="mt-6 rounded-lg border border-red-300/15 bg-red-300/[0.035] p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-white">Before</p>
              <p className="mt-1 text-sm text-muted">
                A visitor shows intent, but the business has no reliable path
                after that moment.
              </p>
            </div>

            <div className="grid gap-2 text-sm text-muted sm:min-w-56">
              {["Visit", "Exit", "Forgotten"].map((item, index) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="grid size-6 place-items-center rounded-full border border-red-300/25 bg-red-300/10 text-[10px] font-semibold text-red-200">
                    {index + 1}
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-lg border border-primary/25 bg-primary/[0.045] p-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-white">After KarNYX</p>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Connected
            </p>
          </div>

          <div className="relative mt-5 rounded-lg border border-white/10 bg-background/70 p-4">
            <div className="absolute left-8 right-8 top-[2.05rem] hidden h-px bg-primary/20 sm:block" />
            <span className="system-pulse-line absolute left-[-45%] top-[2.05rem] hidden h-px w-2/5 bg-gradient-to-r from-transparent via-primary/90 to-transparent sm:block" />

            <div className="grid gap-4 sm:grid-cols-3">
              {systemSignals.map((item, index) => (
                <div key={item.label} className="system-node relative">
                  <div className="flex items-start gap-3 sm:block">
                    <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full border border-primary/35 bg-background text-primary shadow-[0_0_20px_rgb(59_130_246_/_25%)]">
                      <CheckCircle2 className="size-5" aria-hidden="true" />
                    </span>
                    <div className="rounded-lg border border-white/10 bg-background/85 p-3 sm:mt-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary/80">
                        0{index + 1}
                      </p>
                      <p className="mt-2 text-sm font-semibold text-white">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-muted">
          <span>One path from first click to final conversion</span>
          <ArrowRight className="size-4 text-primary" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
