"use client";

import { CalendarCheck2 } from "lucide-react";
import { motion } from "motion/react";
import { ButtonLink, Container, WhatsAppMagneticButton } from "@/components/ui";

const ctaEase = [0.16, 1, 0.3, 1] as const;

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgb(59_130_246_/_0.24),transparent_34%),linear-gradient(180deg,rgb(10_10_10_/_0.76),rgb(11_31_58_/_0.88))]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ duration: 0.7, ease: ctaEase }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Free audit
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Get Your Free Client Acquisition Audit
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            We&apos;ll show you exactly where you&apos;re losing clients.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.div
              animate={{
                scale: [1, 1.025, 1],
                filter: [
                  "drop-shadow(0 0 18px rgb(59 130 246 / 0.18))",
                  "drop-shadow(0 0 30px rgb(59 130 246 / 0.38))",
                  "drop-shadow(0 0 18px rgb(59 130 246 / 0.18))",
                ],
              }}
              transition={{
                duration: 2.8,
                ease: "easeInOut",
                repeat: Infinity,
              }}
            >
              <ButtonLink
                href="https://calendly.com/karannyx/30min"
                className="h-12 min-w-44 shadow-[0_0_40px_rgb(59_130_246_/_34%)]"
              >
                <CalendarCheck2 className="size-4" aria-hidden="true" />
                Book Call
              </ButtonLink>
            </motion.div>

            <WhatsAppMagneticButton className="min-w-44" />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
