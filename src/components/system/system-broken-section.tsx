"use client";

import { AlertTriangle, DatabaseZap, MousePointerClick, RefreshCcw } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui";

const fadeEase = [0.16, 1, 0.3, 1] as const;

const brokenPoints = [
  {
    icon: MousePointerClick,
    title: "People visit but don't convert",
    description:
      "Interest is real, but the page does not create enough clarity or trust for someone to act.",
    accent: "border-red-400/25 bg-red-400/[0.045] text-red-200",
  },
  {
    icon: DatabaseZap,
    title: "Leads are not tracked properly",
    description:
      "Good inquiries get buried in inboxes, chats, notes, and memory instead of moving through one visible path.",
    accent: "border-primary/25 bg-primary/[0.06] text-primary",
  },
  {
    icon: RefreshCcw,
    title: "Follow-ups are manual and inconsistent",
    description:
      "The buyer is warm for a short window. Slow or uneven follow-up quietly hands that attention away.",
    accent: "border-red-400/25 bg-red-400/[0.045] text-red-200",
  },
];

export function SystemBrokenSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0A0A0A] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgb(248_113_113_/_0.10),transparent_30%),radial-gradient(circle_at_86%_10%,rgb(59_130_246_/_0.14),transparent_34%)]" />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -90px 0px" }}
          transition={{ duration: 0.68, ease: fadeEase }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-400/[0.055] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-red-200">
            <AlertTriangle className="size-4" aria-hidden="true" />
            Broken systems
          </div>

          <h2 className="mt-5 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Your business is leaking clients.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
            The uncomfortable part is that the leak often looks normal. People
            browse, leads arrive, someone says they will follow up, and revenue
            slips out through the gaps.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -90px 0px" }}
          variants={{
            show: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          className="mt-10 grid gap-4 lg:grid-cols-3"
        >
          {brokenPoints.map((point) => {
            const Icon = point.icon;

            return (
              <motion.article
                key={point.title}
                variants={{
                  hidden: { opacity: 0, y: 26 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.64, ease: fadeEase },
                  },
                }}
                className="rounded-lg border border-white/10 bg-white/[0.035] p-5"
              >
                <span
                  className={`grid size-12 place-items-center rounded-lg border ${point.accent}`}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold leading-tight text-white">
                  {point.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {point.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
