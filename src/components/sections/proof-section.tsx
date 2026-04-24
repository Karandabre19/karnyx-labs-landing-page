"use client";

import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  LayoutDashboard,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui";

const proofEase = [0.16, 1, 0.3, 1] as const;

const breakdown: Array<{
  label: string;
  copy: string;
  icon: LucideIcon;
}> = [
  {
    label: "Problem",
    copy: "The clinic needed a trustworthy digital presence that could explain services clearly and move patients toward inquiry.",
    icon: LayoutDashboard,
  },
  {
    label: "System installed",
    copy: "A 19-page clinic website with structured service pages, trust sections, conversion paths, and lead capture points.",
    icon: CheckCircle2,
  },
  {
    label: "Result",
    copy: "Delivered in 5 days, giving the clinic a campaign-ready platform built for patient acquisition.",
    icon: Clock3,
  },
];

const upcomingProjects = [
  {
    title: "Service Business System",
    focus: "Website, lead capture, CRM routing",
  },
  {
    title: "PropPlus Growth Engine",
    focus: "Property landing pages, inquiry flow, nurture",
  },
  {
    title: "AI Marketing Stack",
    focus: "Campaign pages, automation, reporting layer",
  },
  {
    title: "Local Brand Acquisition Hub",
    focus: "Search presence, trust pages, conversion paths",
  },
];

export function ProofSection() {
  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_24%,rgb(59_130_246_/_0.14),transparent_30%),linear-gradient(180deg,rgb(7_17_31_/_0.72),rgb(10_10_10_/_0.86))]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ duration: 0.7, ease: proofEase }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Proof
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Built fast, but structured like a real acquisition asset.
          </h2>
          <p className="mt-5 text-base leading-7 text-muted sm:text-lg sm:leading-8">
            The system is not theoretical. It is designed, shipped, and
            organized around the exact journey a client takes before they
            contact you.
          </p>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.012 }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ delay: 0.12, duration: 0.72, ease: proofEase }}
          className="group mt-12 overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] shadow-[0_24px_90px_rgb(0_0_0_/_30%)] transition-shadow duration-300 hover:border-primary/35 hover:shadow-[0_0_44px_rgb(59_130_246_/_16%),0_24px_90px_rgb(0_0_0_/_34%)]"
        >
          <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="relative min-h-[21rem] overflow-hidden border-b border-white/10 bg-[#06101c] p-5 sm:p-7 lg:border-b-0 lg:border-r">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_42%_30%,rgb(59_130_246_/_0.22),transparent_36%)]" />
              <div className="relative h-full rounded-lg border border-white/10 bg-background/72 p-3 shadow-[inset_0_1px_0_rgb(255_255_255_/_0.05)]">
                <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                  <span className="size-2.5 rounded-full bg-[#ef4444]/80" />
                  <span className="size-2.5 rounded-full bg-[#f59e0b]/80" />
                  <span className="size-2.5 rounded-full bg-[#22c55e]/80" />
                  <span className="ml-3 h-5 flex-1 rounded-full border border-white/10 bg-white/[0.04]" />
                </div>

                <div className="mt-5 grid gap-4">
                  <div className="overflow-hidden rounded-lg border border-primary/25 bg-primary/[0.06] p-4">
                    <div className="h-3 w-24 rounded-full bg-primary/60" />
                    <div className="mt-5 h-8 w-4/5 rounded-md bg-white/85" />
                    <div className="mt-3 h-3 w-2/3 rounded-full bg-white/18" />
                    <div className="mt-2 h-3 w-1/2 rounded-full bg-white/12" />
                    <div className="mt-6 h-9 w-32 rounded-lg bg-primary shadow-[0_0_24px_rgb(59_130_246_/_32%)]" />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {[0, 1, 2].map((item) => (
                      <div
                        key={item}
                        className="rounded-lg border border-white/10 bg-white/[0.035] p-3"
                      >
                        <div className="size-7 rounded-lg bg-primary/20" />
                        <div className="mt-4 h-2 w-4/5 rounded-full bg-white/20" />
                        <div className="mt-2 h-2 w-2/3 rounded-full bg-white/10" />
                      </div>
                    ))}
                  </div>

                  <div className="rounded-lg border border-white/10 bg-white/[0.025] p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="h-3 w-28 rounded-full bg-white/20" />
                      <div className="h-6 w-20 rounded-full bg-primary/25" />
                    </div>
                    <div className="mt-4 grid grid-cols-4 gap-2">
                      {[36, 58, 44, 76].map((height, index) => (
                        <span
                          key={`${height}-${index}`}
                          style={{ height }}
                          className="block rounded-t-sm bg-gradient-to-t from-primary/30 to-primary"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-7 lg:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                    Case preview
                  </p>
                  <h3 className="mt-4 text-3xl font-semibold leading-tight text-white">
                    Clinic Growth System
                  </h3>
                  <p className="mt-3 text-base leading-7 text-muted">
                    Delivered a 19-page clinic website in 5 days
                  </p>
                </div>

                <div className="w-fit rounded-full border border-primary/20 bg-primary/[0.07] px-3 py-2 text-xs font-semibold text-primary">
                  5-day delivery
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {breakdown.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: 18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                      transition={{
                        delay: 0.22 + index * 0.09,
                        duration: 0.58,
                        ease: proofEase,
                      }}
                      className="grid grid-cols-[2.75rem_1fr] gap-4 rounded-lg border border-white/10 bg-background/58 p-4 transition-colors duration-300 group-hover:border-white/15"
                    >
                      <span className="grid size-11 place-items-center rounded-lg border border-primary/25 bg-primary/[0.07] text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {item.label}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-muted">
                          {item.copy}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5 text-sm font-semibold text-primary">
                <span>Proof that speed and system thinking can work together</span>
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </motion.article>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ delay: 0.18, duration: 0.68, ease: proofEase }}
          className="mt-6 rounded-lg border border-white/10 bg-white/[0.025] p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                More proof coming soon
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                More systems are being built and documented.
              </h3>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              The clinic build is the first public preview. New case snapshots
              will be added as each project has enough real context to show the
              problem, system, and result clearly.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {upcomingProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -110px 0px" }}
                transition={{
                  delay: 0.26 + index * 0.07,
                  duration: 0.52,
                  ease: proofEase,
                }}
                className="group/upcoming rounded-lg border border-white/10 bg-background/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_0_28px_rgb(59_130_246_/_13%)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-primary/20 bg-primary/[0.08] px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-primary">
                    Coming soon
                  </span>
                  <span className="size-2 rounded-full bg-primary/70 shadow-[0_0_16px_rgb(59_130_246_/_65%)]" />
                </div>
                <h4 className="mt-5 text-base font-semibold leading-6 text-white">
                  {project.title}
                </h4>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {project.focus}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
