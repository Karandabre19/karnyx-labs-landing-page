"use client";

import {
  BarChart3,
  Clock3,
  Repeat2,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui";

const outcomeEase = [0.16, 1, 0.3, 1] as const;

const outcomes: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
  value: number;
  progress: string;
}> = [
  {
    icon: BarChart3,
    title: "Predictable lead flow",
    description: "Lead sources, capture points, and next steps become visible.",
    value: 1,
    progress: "82%",
  },
  {
    icon: Clock3,
    title: "Faster response time",
    description: "New inquiries can trigger immediate routing and follow-up.",
    value: 2,
    progress: "76%",
  },
  {
    icon: TrendingUp,
    title: "Higher conversion rate",
    description: "Each decision point is easier to measure and improve.",
    value: 3,
    progress: "68%",
  },
  {
    icon: Repeat2,
    title: "Less manual work",
    description: "Repeated handoffs move into one managed system.",
    value: 4,
    progress: "72%",
  },
];

export function SystemOutcomeSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#081423] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_16%,rgb(59_130_246_/_0.18),transparent_34%),radial-gradient(circle_at_18%_82%,rgb(59_130_246_/_0.10),transparent_30%)]" />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -90px 0px" }}
          transition={{ duration: 0.68, ease: outcomeEase }}
          className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-end"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Outcomes
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              The dashboard starts showing what used to be hidden.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted lg:justify-self-end">
            When the system is connected, the business can see where leads come
            from, how fast they are handled, and where conversion is improving.
          </p>
        </motion.div>

        <div className="mt-12 rounded-lg border border-white/10 bg-white/[0.035] p-4 shadow-[0_24px_90px_rgb(0_0_0_/_28%)] sm:p-6">
          <div className="grid gap-4 lg:grid-cols-4">
            {outcomes.map((outcome, index) => {
              const Icon = outcome.icon;

              return (
                <motion.article
                  key={outcome.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -100px 0px" }}
                  transition={{
                    delay: index * 0.08,
                    duration: 0.64,
                    ease: outcomeEase,
                  }}
                  className="rounded-lg border border-white/10 bg-background/72 p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-11 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-4xl font-semibold leading-none text-primary drop-shadow-[0_0_20px_rgb(59_130_246_/_30%)]">
                      <AnimatedCounter target={outcome.value} />
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold leading-tight text-white">
                    {outcome.title}
                  </h3>
                  <p className="mt-3 min-h-18 text-sm leading-6 text-muted">
                    {outcome.description}
                  </p>

                  <div className="mt-5">
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      <span>System signal</span>
                      <span className="text-primary">{outcome.progress}</span>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                      <motion.span
                        className="block h-full rounded-full bg-primary shadow-[0_0_22px_rgb(59_130_246_/_45%)]"
                        initial={{ width: 0 }}
                        whileInView={{ width: outcome.progress }}
                        viewport={{ once: true, margin: "0px 0px -100px 0px" }}
                        transition={{
                          delay: 0.2 + index * 0.08,
                          duration: 0.8,
                          ease: outcomeEase,
                        }}
                      />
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

function AnimatedCounter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) {
      return;
    }

    let animationFrame = 0;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animationFrame = requestAnimationFrame(() => setValue(target));
      return () => cancelAnimationFrame(animationFrame);
    }

    let frame = 0;
    const totalFrames = 42;

    const tick = () => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setValue(Math.round(target * eased));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(tick);
      }
    };

    animationFrame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, target]);

  return <span ref={ref}>{String(value).padStart(2, "0")}</span>;
}
