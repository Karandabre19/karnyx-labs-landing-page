"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  HeartHandshake,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { ButtonLink, Container } from "@/components/ui";
import type { BlogPost } from "@/lib/blog";

const blogEase = [0.16, 1, 0.3, 1] as const;

const trustSignals = [
  {
    icon: SearchCheck,
    title: "Intent",
    description: "Meet people at the moment they are already looking.",
  },
  {
    icon: ShieldCheck,
    title: "Safety",
    description: "Lower doubt with proof, process, and clear next steps.",
  },
  {
    icon: HeartHandshake,
    title: "Action",
    description: "Make contact feel simple, human, and worth starting.",
  },
];

const buyerStates = ["Searching", "Comparing", "Hesitating", "Ready"];

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function BlogIndexPage({ posts }: { posts: BlogPost[] }) {
  return (
    <main className="overflow-hidden">
      <section className="relative bg-background py-20 sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_18%,rgb(59_130_246_/_0.22),transparent_34%),linear-gradient(180deg,rgb(11_31_58_/_0.22),rgb(10_10_10_/_0.96))]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

        <Container className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: blogEase }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.08] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary"
            >
              <Sparkles className="size-4" aria-hidden="true" />
              Conversion thinking
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.74, ease: blogEase }}
              className="mt-6 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl"
            >
              High-conversion blog for businesses that need more qualified
              leads.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.72, ease: blogEase }}
              className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8"
            >
              Practical articles on trust, buyer emotion, website conversion,
              and the systems that move people from doubt to confident action.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.7, ease: blogEase }}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <ButtonLink href="#latest-posts" className="h-12 w-full sm:w-auto">
                Read Playbooks
              </ButtonLink>
              <ButtonLink
                href="/contact"
                variant="secondary"
                className="h-12 w-full sm:w-auto"
              >
                Get Free Audit
              </ButtonLink>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.82, ease: blogEase }}
          >
            <BuyerEmotionVisual />
          </motion.div>
        </Container>
      </section>

      <section id="latest-posts" className="relative bg-[#081423] py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgb(59_130_246_/_0.16),transparent_34%)]" />

        <Container className="relative">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Latest playbooks
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Articles built around what buyers feel before they contact you.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted">
              Each post is written to be useful for real business decisions:
              clear diagnosis, trusted proof, and a practical next step.
            </p>
          </div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "0px 0px -90px 0px" }}
            variants={{
              animate: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
            className="mt-12 grid gap-5 lg:grid-cols-2"
          >
            {posts.map((post, index) => (
              <motion.article
                key={post.slug}
                variants={{
                  initial: { opacity: 0, y: 30, scale: 0.98 },
                  animate: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.68, ease: blogEase },
                  },
                }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] transition-colors duration-300 hover:border-primary/40"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgb(59_130_246_/_0.18),transparent_36%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/55 to-transparent" />

                <Link
                  href={`/blog/${post.slug}`}
                  className="relative block p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
                    <span className="rounded-full border border-primary/20 bg-primary/[0.08] px-3 py-1 text-primary">
                      {post.category}
                    </span>
                    <span className="text-muted">{formatDate(post.publishedAt)}</span>
                    <span className="text-muted">{post.readingTime}</span>
                  </div>

                  <h2 className="mt-5 text-2xl font-semibold leading-tight text-white sm:text-3xl">
                    {post.title}
                  </h2>

                  <p className="mt-4 text-sm leading-6 text-muted sm:text-base sm:leading-7">
                    {post.description}
                  </p>

                  <div className="mt-5 rounded-lg border border-white/10 bg-background/60 p-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
                        <HeartHandshake className="size-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary/80">
                          Human trigger
                        </p>
                        <p className="mt-2 text-sm leading-6 text-white/82">
                          {post.emotionalHook}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {post.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-3 text-xs leading-5 text-muted"
                      >
                        {highlight}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 text-sm font-semibold text-primary">
                    <span>Read article</span>
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>

                  <span className="absolute right-5 top-5 text-5xl font-semibold text-white/[0.03]">
                    0{index + 1}
                  </span>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </Container>
      </section>

      <section className="relative bg-background py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_48%_12%,rgb(59_130_246_/_0.12),transparent_32%)]" />

        <Container className="relative grid gap-10 lg:grid-cols-[0.76fr_1.24fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Why this blog exists
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Better conversion starts with respecting the human on the other
              side of the screen.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted">
              People rarely convert because a page looks flashy. They convert
              when the page reduces uncertainty, proves competence, and makes
              the next action feel low-risk.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {trustSignals.map((signal, index) => {
              const Icon = signal.icon;

              return (
                <motion.article
                  key={signal.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -80px 0px" }}
                  transition={{
                    delay: index * 0.08,
                    duration: 0.64,
                    ease: blogEase,
                  }}
                  className="rounded-lg border border-white/10 bg-white/[0.035] p-5"
                >
                  <span className="grid size-12 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {signal.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {signal.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>
    </main>
  );
}

function BuyerEmotionVisual() {
  return (
    <div className="relative mx-auto max-w-[36rem] rounded-lg border border-white/10 bg-white/[0.035] p-4 shadow-[0_24px_90px_rgb(0_0_0_/_36%)]">
      <div className="pointer-events-none absolute -inset-8 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-lg border border-primary/20 bg-background/82 p-5">
        <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255_/_0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="relative">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="text-sm font-semibold text-white">
                Buyer emotion map
              </p>
              <p className="mt-1 text-xs text-muted">
                From doubt to qualified action
              </p>
            </div>
            <span className="rounded-full border border-primary/20 bg-primary/[0.08] px-3 py-1 text-xs font-semibold text-primary">
              Live path
            </span>
          </div>

          <div className="relative mt-6">
            <div className="absolute left-6 top-6 hidden h-px w-[calc(100%-3rem)] bg-primary/20 sm:block" />
            <motion.span
              className="absolute left-6 top-6 hidden h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent sm:block"
              animate={{ x: [0, 330, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="grid gap-4 sm:grid-cols-4">
              {buyerStates.map((state, index) => (
                <motion.div
                  key={state}
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2,
                  }}
                  className="relative rounded-lg border border-white/10 bg-background/75 p-3"
                >
                  <span className="grid size-12 place-items-center rounded-full border border-primary/30 bg-primary/[0.08] text-sm font-semibold text-primary shadow-[0_0_24px_rgb(59_130_246_/_18%)]">
                    0{index + 1}
                  </span>
                  <p className="mt-4 text-sm font-semibold text-white">
                    {state}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-primary/20 bg-primary/[0.055] p-4">
            <div className="flex items-start gap-3">
              <TrendingUp className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Conversion is an emotional sequence.
                </p>
                <p className="mt-2 text-sm leading-6 text-muted">
                  The strongest pages make visitors feel seen, safe, informed,
                  and ready before asking them to act.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {["Clear message", "Visible proof", "Fast contact"].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.035] px-3 py-3 text-sm text-muted"
              >
                <BadgeCheck className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
