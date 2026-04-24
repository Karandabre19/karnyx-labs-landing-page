"use client";

import {
  ArrowUpRight,
  Gauge,
  TimerReset,
  TrendingUp,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui";

const outcomeEase = [0.16, 1, 0.3, 1] as const;

const metrics: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  note: string;
}> = [
  {
    icon: UsersRound,
    title: "More Qualified Leads",
    description: "Better clients, not time-wasters",
    value: 2.4,
    decimals: 1,
    suffix: "x",
    note: "Intent, source, and context stay attached to every lead.",
  },
  {
    icon: TimerReset,
    title: "Faster Response Time",
    description: "Instant follow-ups increase conversion",
    value: 60,
    prefix: "<",
    suffix: " sec",
    note: "The first response starts while the prospect is still warm.",
  },
  {
    icon: TrendingUp,
    title: "Higher Conversion Rate",
    description: "Turn visitors into paying customers",
    value: 31,
    prefix: "+",
    suffix: "%",
    note: "Traffic, capture, nurture, and handoff support the same goal.",
  },
];

const activityRows = [
  { label: "Visitors identified", value: "1,284", width: "92%" },
  { label: "Qualified leads", value: "318", width: "66%" },
  { label: "Fast follow-ups", value: "286", width: "58%" },
  { label: "Sales-ready conversations", value: "74", width: "38%" },
];

function AnimatedMetric({
  value,
  decimals = 0,
  prefix = "",
  suffix,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "0px 0px -120px 0px",
  });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!isInView) {
      return;
    }

    let frame = 0;
    const duration = 1200;
    const startedAt = performance.now();

    const tick = (time: number) => {
      const progress = Math.min((time - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCurrent(value * eased);

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {current.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function OutcomeSection() {
  return (
    <section className="relative overflow-hidden bg-[#07111f] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_12%,rgb(59_130_246_/_0.18),transparent_32%),linear-gradient(180deg,rgb(10_10_10_/_0.2),rgb(10_10_10_/_0.6))]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent" />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ duration: 0.7, ease: outcomeEase }}
          className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Outcomes
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              When every handoff is managed, growth becomes visible.
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8 lg:justify-self-end">
            The system is built to show what is working, what needs attention,
            and where the next qualified conversation should come from.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ delay: 0.08, duration: 0.72, ease: outcomeEase }}
          className="mt-12 overflow-hidden rounded-lg border border-white/10 bg-background/70 shadow-[0_24px_90px_rgb(0_0_0_/_30%)]"
        >
          <div className="flex flex-col gap-4 border-b border-white/10 bg-white/[0.025] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
                <Gauge className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">
                  Acquisition dashboard
                </p>
                <p className="text-xs text-muted">
                  One view from traffic to booked conversations
                </p>
              </div>
            </div>

            <div className="flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.07] px-3 py-2 text-xs font-semibold text-primary">
              <span className="size-2 rounded-full bg-primary shadow-[0_0_16px_rgb(59_130_246_/_75%)]" />
              System active
            </div>
          </div>

          <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-3">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;

              return (
                <motion.article
                  key={metric.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -110px 0px" }}
                  transition={{
                    delay: 0.16 + index * 0.1,
                    duration: 0.62,
                    ease: outcomeEase,
                  }}
                  className="group rounded-lg border border-white/10 bg-white/[0.035] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_0_34px_rgb(59_130_246_/_15%)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-11 place-items-center rounded-lg border border-primary/25 bg-background text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="size-5 text-primary/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-6 text-4xl font-semibold tracking-normal text-primary sm:text-5xl">
                    <AnimatedMetric
                      value={metric.value}
                      decimals={metric.decimals}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                    />
                  </p>

                  <h3 className="mt-5 text-xl font-semibold text-white">
                    {metric.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-muted">
                    {metric.description}
                  </p>
                  <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-6 text-muted">
                    {metric.note}
                  </p>
                </motion.article>
              );
            })}
          </div>

          <div className="grid gap-4 border-t border-white/10 p-4 sm:p-6 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -110px 0px" }}
              transition={{ delay: 0.26, duration: 0.65, ease: outcomeEase }}
              className="rounded-lg border border-white/10 bg-white/[0.025] p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Lead quality trend
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    More of the right people reach the sales conversation.
                  </p>
                </div>
                <p className="rounded-full border border-primary/20 bg-primary/[0.07] px-3 py-1 text-xs font-semibold text-primary">
                  +18% this month
                </p>
              </div>

              <div className="mt-8 flex h-36 items-end gap-3">
                {[34, 46, 42, 58, 67, 76, 88].map((height, index) => (
                  <motion.span
                    key={`${height}-${index}`}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                    transition={{
                      delay: 0.34 + index * 0.06,
                      duration: 0.52,
                      ease: outcomeEase,
                    }}
                    style={{ height: `${height}%` }}
                    className="w-full origin-bottom rounded-t-sm bg-gradient-to-t from-primary/30 to-primary shadow-[0_0_22px_rgb(59_130_246_/_18%)]"
                  />
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -110px 0px" }}
              transition={{ delay: 0.32, duration: 0.65, ease: outcomeEase }}
              className="rounded-lg border border-primary/20 bg-primary/[0.055] p-5"
            >
              <p className="text-sm font-semibold text-white">
                Pipeline movement
              </p>
              <div className="mt-5 space-y-5">
                {activityRows.map((row, index) => (
                  <div key={row.label}>
                    <div className="flex items-center justify-between gap-4 text-sm">
                      <span className="text-muted">{row.label}</span>
                      <span className="font-semibold text-white">
                        {row.value}
                      </span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                      <motion.span
                        initial={{ width: 0 }}
                        whileInView={{ width: row.width }}
                        viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                        transition={{
                          delay: 0.36 + index * 0.08,
                          duration: 0.7,
                          ease: outcomeEase,
                        }}
                        className="block h-full rounded-full bg-primary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
