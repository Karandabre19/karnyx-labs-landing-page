"use client";

import { gsap } from "gsap";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2, Network, Sparkles } from "lucide-react";
import { ButtonLink, Container } from "@/components/ui";

const heroEase = [0.16, 1, 0.3, 1] as const;

const textStagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.11,
    },
  },
};

const textItem = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      ease: heroEase,
    },
  },
};

const systemSteps = ["Capture", "Nurture", "Convert"];

export function SystemHero() {
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = backgroundRef.current;

    if (!root) {
      return;
    }

    const context = gsap.context(() => {
      gsap.to(".system-hero-glow", {
        x: 34,
        y: -22,
        scale: 1.08,
        duration: 8,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      gsap.to(".system-hero-line", {
        xPercent: 120,
        duration: 18,
        ease: "none",
        repeat: -1,
        stagger: 2.2,
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={backgroundRef}
      className="relative isolate overflow-hidden border-b border-white/10 bg-[#0A0A0A] py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(10_10_10_/_0.86),rgb(10_10_10_/_0.98)),linear-gradient(90deg,rgb(255_255_255_/_0.035)_1px,transparent_1px),linear-gradient(rgb(255_255_255_/_0.035)_1px,transparent_1px)] bg-[size:auto,72px_72px,72px_72px]" />
      <div className="system-hero-glow pointer-events-none absolute right-[-8rem] top-12 -z-10 h-80 w-80 rounded-full bg-primary/20 blur-[120px] sm:h-[30rem] sm:w-[30rem]" />
      <div className="pointer-events-none absolute bottom-[-10rem] left-[-8rem] -z-10 h-72 w-72 rounded-full bg-primary/10 blur-[110px]" />

      {[0, 1, 2].map((line) => (
        <span
          key={line}
          className="system-hero-line pointer-events-none absolute left-[-45%] -z-10 h-px w-2/5 bg-gradient-to-r from-transparent via-primary/35 to-transparent"
          style={{ top: `${24 + line * 18}%` }}
        />
      ))}

      <Container className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <motion.div
          variants={textStagger}
          initial="hidden"
          animate="show"
          className="max-w-3xl text-left"
        >
          <motion.div
            variants={textItem}
            className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.08] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary"
          >
            <Network className="size-4" aria-hidden="true" />
            KarNYX system
          </motion.div>

          <motion.h1
            variants={textItem}
            className="mt-6 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            This is not a website.
            <span className="block text-white/84">
              This is your client acquisition system.
            </span>
          </motion.h1>

          <motion.p
            variants={textItem}
            className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8"
          >
            We design and install a complete system that captures, nurtures, and
            converts your leads automatically.
          </motion.p>

          <motion.div variants={textItem} className="mt-9">
            <ButtonLink href="/contact" className="h-12 w-full sm:w-auto">
              Get Free Audit
            </ButtonLink>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.26, duration: 0.82, ease: heroEase }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] p-4 shadow-[0_24px_90px_rgb(0_0_0_/_34%)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_16%,rgb(59_130_246_/_0.2),transparent_32%)]" />
            <div className="relative rounded-lg border border-primary/20 bg-background/82 p-5">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Acquisition engine
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    One path from attention to action
                  </p>
                </div>
                <Sparkles className="size-5 text-primary" aria-hidden="true" />
              </div>

              <div className="relative mt-6">
                <div className="absolute left-6 right-6 top-6 hidden h-px bg-primary/20 sm:block" />
                <span className="system-hero-line absolute left-[-35%] top-6 hidden h-px w-1/2 bg-gradient-to-r from-transparent via-primary/90 to-transparent sm:block" />

                <div className="grid gap-4 sm:grid-cols-3">
                  {systemSteps.map((step, index) => (
                    <div key={step} className="relative">
                      <span className="relative z-10 grid size-12 place-items-center rounded-full border border-primary/30 bg-background text-primary shadow-[0_0_22px_rgb(59_130_246_/_18%)]">
                        <CheckCircle2 className="size-5" aria-hidden="true" />
                      </span>
                      <div className="mt-4 rounded-lg border border-white/10 bg-white/[0.035] p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary/75">
                          0{index + 1}
                        </p>
                        <p className="mt-2 text-sm font-semibold text-white">
                          {step}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-lg border border-primary/20 bg-primary/[0.055] px-4 py-3">
                <p className="text-sm font-semibold text-white">
                  Leads move with structure
                </p>
                <ArrowRight className="size-4 text-primary" aria-hidden="true" />
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
