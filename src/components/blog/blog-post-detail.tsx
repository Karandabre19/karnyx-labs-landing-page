"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock3,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";
import { motion } from "motion/react";
import { ButtonLink, Container } from "@/components/ui";
import type { BlogPost } from "@/lib/blog";

const articleEase = [0.16, 1, 0.3, 1] as const;

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function BlogPostDetail({
  post,
  relatedPosts,
}: {
  post: BlogPost;
  relatedPosts: BlogPost[];
}) {
  return (
    <main className="overflow-hidden">
      <article>
        <header className="relative bg-background py-16 sm:py-20 lg:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_16%,rgb(59_130_246_/_0.2),transparent_34%),linear-gradient(180deg,rgb(11_31_58_/_0.24),rgb(10_10_10_/_0.96))]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

          <Container className="relative">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-white"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to blog
            </Link>

            <div className="mt-8 grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: articleEase }}
                  className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  <span className="rounded-full border border-primary/20 bg-primary/[0.08] px-3 py-1 text-primary">
                    {post.category}
                  </span>
                  <span className="text-muted">{formatDate(post.publishedAt)}</span>
                  <span className="text-muted">{post.readingTime}</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08, duration: 0.74, ease: articleEase }}
                  className="mt-6 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl"
                >
                  {post.title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18, duration: 0.72, ease: articleEase }}
                  className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8"
                >
                  {post.description}
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 28 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.82, ease: articleEase }}
                className="relative"
              >
                <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" />
                <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] p-4 shadow-[0_24px_90px_rgb(0_0_0_/_36%)]">
                  <div className="rounded-lg border border-primary/20 bg-background/82 p-5">
                    <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                      <div>
                        <p className="text-sm font-semibold text-white">
                          Conversion promise
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          What this article helps fix
                        </p>
                      </div>
                      <Sparkles className="size-5 text-primary" aria-hidden="true" />
                    </div>

                    <p className="mt-5 text-xl font-semibold leading-8 text-white">
                      {post.promise}
                    </p>

                    <div className="mt-5 grid gap-3">
                      {post.highlights.map((highlight, index) => (
                        <motion.div
                          key={highlight}
                          animate={{ x: [0, 5, 0] }}
                          transition={{
                            duration: 3.4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: index * 0.18,
                          }}
                          className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-3"
                        >
                          <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
                            <BadgeCheck className="size-4" aria-hidden="true" />
                          </span>
                          <p className="text-sm leading-6 text-muted">
                            {highlight}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </header>

        <section className="relative bg-[#081423] py-20 sm:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgb(59_130_246_/_0.14),transparent_34%)]" />

          <Container className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
            <div className="min-w-0">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -80px 0px" }}
                transition={{ duration: 0.68, ease: articleEase }}
                className="rounded-lg border border-white/10 bg-white/[0.035] p-5 sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
                    <HeartHandshake className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-2xl font-semibold leading-tight text-white">
                      The human tension behind the problem
                    </h2>
                    <p className="mt-4 text-base leading-8 text-muted">
                      {post.intro}
                    </p>
                    <p className="mt-4 text-base leading-8 text-white/82">
                      {post.emotionalHook}
                    </p>
                  </div>
                </div>
              </motion.div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <InsightPanel
                  icon={Target}
                  title="What is costing leads"
                  body={post.audiencePain}
                />
                <InsightPanel
                  icon={ShieldCheck}
                  title="What changes conversion"
                  body={post.conversionPrinciple}
                />
              </div>

              <div className="mt-10 space-y-6">
                {post.sections.map((section, index) => (
                  <motion.section
                    key={section.heading}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px -90px 0px" }}
                    transition={{
                      delay: index * 0.04,
                      duration: 0.68,
                      ease: articleEase,
                    }}
                    className="rounded-lg border border-white/10 bg-background/64 p-5 sm:p-7"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                          {section.eyebrow}
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold leading-tight text-white sm:text-3xl">
                          {section.heading}
                        </h2>
                      </div>
                      <span className="w-fit rounded-full border border-primary/20 bg-primary/[0.08] px-3 py-1 text-xs font-semibold text-primary">
                        Step 0{index + 1}
                      </span>
                    </div>

                    <div className="mt-5 space-y-4">
                      {section.body.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-base leading-8 text-muted"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {section.bullets ? (
                      <ul className="mt-6 grid gap-3">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-3 text-sm leading-6 text-white/82"
                          >
                            <CheckCircle2
                              className="mt-0.5 size-4 shrink-0 text-primary"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    <div className="mt-6 rounded-lg border border-primary/20 bg-primary/[0.055] p-4">
                      <p className="text-sm font-semibold text-white">
                        Trust takeaway
                      </p>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        {section.takeaway}
                      </p>
                    </div>
                  </motion.section>
                ))}
              </div>

              <motion.section
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -90px 0px" }}
                transition={{ duration: 0.68, ease: articleEase }}
                className="mt-10 rounded-lg border border-primary/20 bg-primary/[0.055] p-5 sm:p-7"
              >
                <h2 className="text-2xl font-semibold leading-tight text-white sm:text-3xl">
                  What to do next
                </h2>
                <p className="mt-4 text-base leading-8 text-muted">
                  {post.conclusion}
                </p>
                <div className="mt-7 flex flex-col gap-4 sm:flex-row">
                  <ButtonLink href="/contact" className="h-12 w-full sm:w-auto">
                    Get Free Audit
                  </ButtonLink>
                  <ButtonLink
                    href="/system"
                    variant="secondary"
                    className="h-12 w-full sm:w-auto"
                  >
                    View System
                  </ButtonLink>
                </div>
              </motion.section>
            </div>

            <aside className="lg:sticky lg:top-28">
              <div className="rounded-lg border border-white/10 bg-background/78 p-5 shadow-[0_24px_90px_rgb(0_0_0_/_26%)]">
                <h2 className="text-lg font-semibold text-white">
                  Reading path
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Use this article as a quick conversion audit for your own
                  website.
                </p>

                <div className="mt-5 space-y-3">
                  {[
                    { icon: Clock3, label: post.readingTime },
                    { icon: MessageCircle, label: "Built for buyer emotion" },
                    { icon: Workflow, label: "Ends with system action" },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-3 text-sm text-muted"
                      >
                        <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{item.label}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-lg border border-primary/20 bg-primary/[0.06] p-4">
                  <p className="text-sm font-semibold text-white">
                    Quick check
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    If your page does not answer trust, clarity, and follow-up,
                    it is probably leaking warm leads.
                  </p>
                </div>
              </div>
            </aside>
          </Container>
        </section>
      </article>

      {relatedPosts.length > 0 ? (
        <section className="relative bg-background py-20 sm:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgb(59_130_246_/_0.12),transparent_32%)]" />

          <Container className="relative">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Keep reading
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                More ways to improve trust and conversion.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="group rounded-lg border border-white/10 bg-white/[0.035] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    {related.category}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold leading-tight text-white">
                    {related.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {related.description}
                  </p>
                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
                    Read next
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </main>
  );
}

function InsightPanel({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof Target;
  title: string;
  body: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.64, ease: articleEase }}
      className="rounded-lg border border-white/10 bg-white/[0.035] p-5"
    >
      <span className="grid size-12 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h2 className="mt-5 text-xl font-semibold text-white">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-muted">{body}</p>
    </motion.div>
  );
}
