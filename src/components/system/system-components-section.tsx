"use client";

import {
  BadgeCheck,
  Bot,
  Database,
  Gauge,
  MonitorSmartphone,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui";

const componentEase = [0.16, 1, 0.3, 1] as const;

const systemComponents: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: MonitorSmartphone,
    title: "Website Engine",
    description:
      "Conversion-focused pages designed to turn visitors into leads.",
  },
  {
    icon: Database,
    title: "CRM Engine",
    description: "Central system to track and manage every lead.",
  },
  {
    icon: Bot,
    title: "Automation Engine",
    description: "Instant follow-ups via WhatsApp, email, and reminders.",
  },
  {
    icon: Gauge,
    title: "Conversion Engine",
    description: "Optimizing every step to increase closing rate.",
  },
];

export function SystemComponentsSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0A0A0A] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_16%_12%,rgb(59_130_246_/_0.13),transparent_32%),radial-gradient(circle_at_88%_70%,rgb(59_130_246_/_0.10),transparent_30%)]" />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -90px 0px" }}
          transition={{ duration: 0.68, ease: componentEase }}
          className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-end"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Inside the system
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Four engines. One client acquisition system.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted lg:justify-self-end">
            These are not independent offers. They are connected parts of one
            operating system built to capture, organize, follow up, and convert.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          variants={{
            show: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
        >
          {systemComponents.map((component, index) => {
            const Icon = component.icon;

            return (
              <motion.article
                key={component.title}
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.64, ease: componentEase },
                  },
                }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] p-5 transition-colors duration-300 hover:border-primary/45 hover:shadow-[0_0_38px_rgb(59_130_246_/_16%)]"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_0%,rgb(59_130_246_/_0.18),transparent_34%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <span className="grid size-12 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary shadow-[0_0_24px_rgb(59_130_246_/_16%)]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary/70">
                      Part 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold leading-tight text-white">
                    {component.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {component.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 rounded-lg border border-white/10 bg-background/60 px-3 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-primary/80">
                    <BadgeCheck className="size-4" aria-hidden="true" />
                    One system layer
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
