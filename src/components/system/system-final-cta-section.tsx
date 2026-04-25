"use client";

import {
  ArrowRight,
  CalendarCheck2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import type { SVGProps } from "react";
import { motion } from "motion/react";
import { Container } from "@/components/ui";

const calendlyHref = "https://calendly.com/karannyx/30min";
const whatsappHref = "https://wa.me/919096839022";
const instagramHref =
  "https://www.instagram.com/karnyxsolution?igsh=enN0MXZhdnN6cTVw";

function InstagramBrandIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M10.4 4.5h11.2c3.25 0 5.9 2.65 5.9 5.9v11.2c0 3.25-2.65 5.9-5.9 5.9H10.4c-3.25 0-5.9-2.65-5.9-5.9V10.4c0-3.25 2.65-5.9 5.9-5.9Zm0 2.2c-2.04 0-3.7 1.66-3.7 3.7v11.2c0 2.04 1.66 3.7 3.7 3.7h11.2c2.04 0 3.7-1.66 3.7-3.7V10.4c0-2.04-1.66-3.7-3.7-3.7H10.4ZM16 11.95a4.05 4.05 0 1 0 0 8.1 4.05 4.05 0 0 0 0-8.1Zm-6.25 4.05a6.25 6.25 0 1 1 12.5 0 6.25 6.25 0 0 1-12.5 0Zm13.05-4.9a1.45 1.45 0 1 0 0-2.9 1.45 1.45 0 0 0 0 2.9Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function SystemFinalCtaSection() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#05080d] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgb(59_130_246_/_0.24),transparent_34%),linear-gradient(180deg,rgb(11_31_58_/_0.36),rgb(5_8_13_/_0.98))]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.09] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            <Sparkles className="size-4" aria-hidden="true" />
            Final step
          </div>

          <h2 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Let&apos;s fix your system.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            We&apos;ll show you exactly where you&apos;re losing clients.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.a
              href={calendlyHref}
              target="_blank"
              rel="noreferrer"
              animate={{
                scale: [1, 1.025, 1],
                boxShadow: [
                  "0 0 30px rgb(59 130 246 / 28%)",
                  "0 0 54px rgb(59 130 246 / 54%)",
                  "0 0 30px rgb(59 130 246 / 28%)",
                ],
              }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-background sm:w-auto"
              aria-label="Book a free audit on Calendly"
            >
              <CalendarCheck2 className="size-4" aria-hidden="true" />
              Book Free Audit
              <ArrowRight className="size-4" aria-hidden="true" />
            </motion.a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.045] px-5 text-sm font-semibold text-white transition-colors hover:border-primary/60 hover:bg-primary/10 sm:w-auto"
              aria-label="Message KarNYX Labs on WhatsApp"
            >
              <MessageCircle className="size-4 text-primary" aria-hidden="true" />
              WhatsApp
            </a>

            <a
              href={instagramHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.045] px-5 text-sm font-semibold text-white transition-colors hover:border-primary/60 hover:bg-primary/10 sm:w-auto"
              aria-label="Open KarNYX Solution on Instagram"
            >
              <InstagramBrandIcon
                className="size-4 text-primary"
                aria-hidden="true"
              />
              Instagram
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
