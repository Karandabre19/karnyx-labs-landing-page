"use client";

import {
  BadgeCheck,
  Database,
  MousePointerClick,
  UserPlus,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui";

const pipelineEase = [0.16, 1, 0.3, 1] as const;

const pipelineSteps: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: MousePointerClick,
    title: "Traffic",
    description: "The right people arrive from search, ads, social, and referrals.",
  },
  {
    icon: UserPlus,
    title: "Capture",
    description: "The page turns anonymous attention into a lead with intent.",
  },
  {
    icon: Database,
    title: "CRM",
    description: "Every lead is stored, tagged, and visible in one operating view.",
  },
  {
    icon: Workflow,
    title: "Automation",
    description: "Follow-up, routing, reminders, and nurture happen without delay.",
  },
  {
    icon: BadgeCheck,
    title: "Conversion",
    description: "The sales moment happens with context, timing, and trust.",
  },
];

const operatingRules = [
  "One buyer journey",
  "One source of truth",
  "One follow-up logic",
];

export function SystemPipelineSection() {
  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgb(59_130_246_/_0.13),transparent_38%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ duration: 0.7, ease: pipelineEase }}
          className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              The system we install
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Not five services. One acquisition pipeline.
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8 lg:justify-self-end">
            A website, CRM, automation, and follow-up sequence only matter when
            they operate together. KarNYX designs the whole route, so each step
            hands the lead to the next without losing context.
          </p>
        </motion.div>

        <div className="mt-12 rounded-lg border border-white/10 bg-white/[0.025] p-4 shadow-[0_24px_80px_rgb(0_0_0_/_24%)] sm:p-6">
          <div className="grid gap-8 lg:grid-cols-[13rem_1fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -120px 0px" }}
              transition={{ delay: 0.1, duration: 0.65, ease: pipelineEase }}
              className="rounded-lg border border-primary/20 bg-primary/[0.055] p-5"
            >
              <p className="text-sm font-semibold text-white">
                Integrated operating layer
              </p>
              <div className="mt-5 space-y-3">
                {operatingRules.map((rule) => (
                  <div key={rule} className="flex items-center gap-3">
                    <span className="size-2 rounded-full bg-primary shadow-[0_0_18px_rgb(59_130_246_/_80%)]" />
                    <span className="text-sm text-muted">{rule}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="relative">
              <motion.div
                className="absolute left-[8%] right-[8%] top-6 hidden h-px origin-left bg-gradient-to-r from-primary/10 via-primary to-primary/10 md:block"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "0px 0px -130px 0px" }}
                transition={{ delay: 0.22, duration: 1.05, ease: pipelineEase }}
              />
              <motion.div
                className="absolute bottom-8 left-6 top-6 w-px origin-top bg-gradient-to-b from-primary/10 via-primary to-primary/10 md:hidden"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "0px 0px -130px 0px" }}
                transition={{ delay: 0.22, duration: 1.05, ease: pipelineEase }}
              />

              <div className="grid gap-5 md:grid-cols-5 md:gap-3">
                {pipelineSteps.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <motion.article
                      key={step.title}
                      initial={{ opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                      transition={{
                        delay: 0.18 + index * 0.1,
                        duration: 0.62,
                        ease: pipelineEase,
                      }}
                      className="group relative grid grid-cols-[3rem_1fr] gap-4 md:block"
                    >
                      <div className="relative z-10 grid size-12 place-items-center rounded-lg border border-primary/30 bg-background text-primary shadow-[0_0_24px_rgb(59_130_246_/_18%)] transition-shadow duration-300 group-hover:shadow-[0_0_34px_rgb(59_130_246_/_34%)]">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>

                      <div className="rounded-lg border border-white/10 bg-background/60 p-4 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-primary/35 group-hover:bg-white/[0.04] md:mt-5 md:min-h-40">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary/75">
                          0{index + 1}
                        </p>
                        <h3 className="mt-2 text-lg font-semibold text-white">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted">
                          {step.description}
                        </p>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -120px 0px" }}
            transition={{ delay: 0.72, duration: 0.6, ease: pipelineEase }}
            className="mt-8 rounded-lg border border-white/10 bg-background/70 p-5 text-center"
          >
            <p className="text-sm font-semibold text-white">
              The point is not to add more tools. The point is to make the
              buyer journey impossible to drop.
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
