"use client";

import { motion } from "motion/react";
import { ButtonLink, Container } from "@/components/ui";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const heroEase = [0.16, 1, 0.3, 1] as const;

export function ServicesHero() {
  return (
    <section className="relative border-b border-white/10 py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_8%,rgb(59_130_246_/_0.14),transparent_34%),linear-gradient(180deg,rgb(11_31_58_/_0.18),rgb(10_10_10_/_0.98))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

      <Container className="relative">
        <motion.div
          className="max-w-4xl"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.6, ease: heroEase }}
            className="text-sm font-semibold uppercase tracking-[0.18em] text-primary"
          >
            Services
          </motion.p>

          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.72, ease: heroEase }}
            className="mt-5 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            This is not a list of services.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.72, ease: heroEase }}
            className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8"
          >
            We don&apos;t sell random deliverables.
            <span className="block">
              We build a complete system that brings you clients.
            </span>
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.72, ease: heroEase }}
            className="mt-9"
          >
            <ButtonLink href="/system" className="h-12 w-full sm:w-auto">
              View How It Works
            </ButtonLink>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
