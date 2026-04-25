"use client";

import { gsap } from "gsap";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Database,
  MousePointerClick,
  UserPlus,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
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
    description: "We bring the right people into a clear, focused entry point.",
  },
  {
    icon: UserPlus,
    title: "Capture",
    description:
      "We turn visitors into real leads with optimized forms and funnels.",
  },
  {
    icon: Database,
    title: "CRM",
    description: "Every lead is stored, tagged, and visible in one pipeline.",
  },
  {
    icon: Workflow,
    title: "Automation",
    description: "Follow-up, reminders, and routing happen without delay.",
  },
  {
    icon: BadgeCheck,
    title: "Conversion",
    description: "Your team closes with context, timing, and trust.",
  },
];

export function SystemVisualPipelineSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    let observer: IntersectionObserver | null = null;

    const context = gsap.context(() => {
      gsap.set(".system-pipeline-draw-x", { scaleX: 0 });
      gsap.set(".system-pipeline-draw-y", { scaleY: 0 });

      const lineDraw = gsap.timeline({ paused: true });

      lineDraw
        .to(".system-pipeline-draw-x", {
          scaleX: 1,
          duration: 1.15,
          ease: "power3.out",
        })
        .to(
          ".system-pipeline-draw-y",
          {
            scaleY: 1,
            duration: 1.15,
            ease: "power3.out",
          },
          0,
        );

      gsap.to(".system-pipeline-pulse", {
        xPercent: 140,
        duration: 8,
        ease: "none",
        repeat: -1,
      });

      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            lineDraw.play();
            observer?.disconnect();
          }
        },
        { threshold: 0.3 },
      );

      observer.observe(section);
    }, section);

    return () => {
      observer?.disconnect();
      context.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/10 bg-[#081423] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgb(59_130_246_/_0.16),transparent_34%),radial-gradient(circle_at_82%_78%,rgb(59_130_246_/_0.10),transparent_30%)]" />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -90px 0px" }}
          transition={{ duration: 0.68, ease: pipelineEase }}
          className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-end"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              System pipeline
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Traffic becomes revenue only when every step hands off cleanly.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted lg:justify-self-end">
            We do not treat your website, CRM, and automations as separate
            pieces. They work as one path from first visit to booked client.
          </p>
        </motion.div>

        <div className="relative mt-12 rounded-lg border border-white/10 bg-white/[0.03] p-5 shadow-[0_24px_90px_rgb(0_0_0_/_28%)] sm:p-6">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgb(59_130_246_/_0.14),transparent_34%)]" />

          <div className="relative">
            <div className="system-pipeline-draw-x absolute left-[7%] right-[7%] top-6 hidden h-px origin-left bg-gradient-to-r from-primary/10 via-primary/80 to-primary/10 lg:block" />
            <div className="system-pipeline-pulse absolute left-[7%] top-6 hidden h-px w-24 bg-gradient-to-r from-transparent via-white to-transparent lg:block" />
            <div className="system-pipeline-draw-y absolute bottom-8 left-6 top-6 w-px origin-top bg-gradient-to-b from-primary/10 via-primary/80 to-primary/10 lg:hidden" />

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "0px 0px -110px 0px" }}
              variants={{
                show: {
                  transition: {
                    staggerChildren: 0.1,
                  },
                },
              }}
              className="grid gap-5 lg:grid-cols-5 lg:gap-4"
            >
              {pipelineSteps.map((step, index) => {
                const Icon = step.icon;
                const isLast = index === pipelineSteps.length - 1;

                return (
                  <motion.article
                    key={step.title}
                    variants={{
                      hidden: { opacity: 0, y: 26 },
                      show: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.64, ease: pipelineEase },
                      },
                    }}
                    className="group relative grid grid-cols-[3rem_1fr] gap-4 lg:block"
                  >
                    <div className="relative z-10 grid size-12 place-items-center rounded-lg border border-primary/30 bg-background text-primary shadow-[0_0_24px_rgb(59_130_246_/_20%)] transition-shadow duration-300 group-hover:shadow-[0_0_38px_rgb(59_130_246_/_36%)]">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>

                    {!isLast ? (
                      <>
                        <ArrowRight
                          className="absolute -right-4 top-4 z-20 hidden size-5 text-primary/70 lg:block"
                          aria-hidden="true"
                        />
                        <ArrowDown
                          className="absolute left-3 top-[3.75rem] z-20 size-5 text-primary/70 lg:hidden"
                          aria-hidden="true"
                        />
                      </>
                    ) : null}

                    <div className="rounded-lg border border-white/10 bg-background/68 p-4 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-primary/35 group-hover:bg-white/[0.04] lg:mt-5 lg:min-h-44">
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
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
