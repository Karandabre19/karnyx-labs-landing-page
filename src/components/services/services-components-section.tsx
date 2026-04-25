"use client";

import {
  Database,
  MessageCircle,
  MonitorSmartphone,
  MousePointerClick,
  SearchCheck,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui";

const components: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: MonitorSmartphone,
    title: "Website Engine",
    description: "We design pages focused on conversion, not just design.",
  },
  {
    icon: MousePointerClick,
    title: "Lead Capture System",
    description: "Forms, funnels, and tracking to capture real leads.",
  },
  {
    icon: Database,
    title: "CRM Structure",
    description: "A simple system to manage and track every lead.",
  },
  {
    icon: MessageCircle,
    title: "Automation Layer",
    description: "Basic automation for faster follow-ups.",
  },
  {
    icon: SearchCheck,
    title: "Conversion Optimization",
    description: "Improving how leads turn into clients.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const sectionEase = [0.16, 1, 0.3, 1] as const;

export function ServicesComponentsSection() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgb(59_130_246_/_0.1),transparent_32%)]" />

      <Container className="relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          transition={{ staggerChildren: 0.08 }}
        >
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.65, ease: sectionEase }}
            className="max-w-3xl"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Section 02
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              What&apos;s inside the system
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {components.map((component) => {
              const Icon = component.icon;

              return (
                <motion.article
                  key={component.title}
                  variants={fadeUp}
                  transition={{ duration: 0.65, ease: sectionEase }}
                  whileHover={{ y: -6 }}
                  className="group rounded-lg border border-white/10 bg-white/[0.035] p-5 shadow-[inset_0_1px_0_rgb(255_255_255_/_0.05)] transition-colors duration-300 hover:border-primary/40 hover:bg-white/[0.05] hover:shadow-[0_0_34px_rgb(59_130_246_/_14%)]"
                >
                  <span className="grid size-12 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary shadow-[0_0_22px_rgb(59_130_246_/_12%)] transition-shadow duration-300 group-hover:shadow-[0_0_30px_rgb(59_130_246_/_28%)]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold leading-snug text-white">
                    {component.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {component.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
