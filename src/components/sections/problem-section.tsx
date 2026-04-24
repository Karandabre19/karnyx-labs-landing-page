"use client";

import {
  MessageSquareWarning,
  SearchX,
  TrendingDown,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui";

const sectionEase = [0.16, 1, 0.3, 1] as const;

const leakPoints: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
  consequence: string;
}> = [
  {
    icon: TrendingDown,
    title: "No consistent leads",
    description: "Your business depends on random referrals and luck.",
    consequence: "Growth feels busy one month and silent the next.",
  },
  {
    icon: SearchX,
    title: "Weak online presence",
    description: "People search for you but don’t trust what they see.",
    consequence: "Interest cools before a conversation ever starts.",
  },
  {
    icon: MessageSquareWarning,
    title: "Manual follow-ups",
    description:
      "Leads are lost because no system captures or nurtures them.",
    consequence: "Good prospects disappear because timing is left to memory.",
  },
];

export function ProblemSection() {
  return (
    <section className="relative overflow-hidden bg-[#081423] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_42%_0%,rgb(59_130_246_/_0.18),transparent_34%),linear-gradient(180deg,rgb(10_10_10_/_0.16),rgb(10_10_10_/_0.64))]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent" />

      <Container className="relative grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ duration: 0.7, ease: sectionEase }}
          className="lg:sticky lg:top-28"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Where the leak starts
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            The issue is rarely one broken page. It is the gap between interest
            and follow-through.
          </h2>
          <p className="mt-5 text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Someone hears about you, searches for you, lands somewhere, and
            thinks about reaching out. If there is no connected system at each
            handoff, that intent quietly disappears.
          </p>

          <div className="mt-8 rounded-lg border border-primary/20 bg-primary/[0.055] p-5">
            <p className="text-sm font-semibold text-white">
              The pattern we fix:
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Attention is created in one place, trust is evaluated in another,
              and follow-up happens somewhere else. KarNYX connects those
              moments into one managed path.
            </p>
          </div>
        </motion.div>

        <div className="relative">
          <div className="absolute bottom-8 left-6 top-6 w-px bg-gradient-to-b from-primary/20 via-primary/70 to-primary/10" />

          <div className="space-y-6">
            {leakPoints.map((point, index) => {
              const Icon = point.icon;

              return (
                <motion.article
                  key={point.title}
                  initial={{ opacity: 0, x: 26 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.65,
                    ease: sectionEase,
                  }}
                  className="group relative grid grid-cols-[3rem_1fr] gap-5"
                >
                  <div className="relative z-10 grid size-12 place-items-center rounded-lg border border-primary/30 bg-[#081423] text-primary shadow-[0_0_24px_rgb(59_130_246_/_18%)] transition-shadow duration-300 group-hover:shadow-[0_0_34px_rgb(59_130_246_/_34%)]">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>

                  <div className="rounded-lg border border-white/10 bg-white/[0.035] p-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-primary/45 group-hover:shadow-[0_0_34px_rgb(59_130_246_/_16%)]">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary/85">
                          Leak 0{index + 1}
                        </p>
                        <h3 className="mt-2 text-xl font-semibold text-white">
                          {point.title}
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-muted">
                          {point.description}
                        </p>
                      </div>
                      <p className="max-w-xs rounded-lg border border-white/10 bg-background/60 px-3 py-2 text-xs leading-5 text-muted">
                        {point.consequence}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
