import type { Metadata } from "next";
import {
  BadgeCheck,
  Handshake,
  MessageCircle,
  Settings2,
  ShieldCheck,
} from "lucide-react";
import { ServicesComponentsSection, ServicesHero } from "@/components/services";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services | KarNYX Labs",
  description:
    "Conversion websites, CRM setup, automation, custom software, and AI-enabled marketing systems built as one practical growth stack.",
};

const process = [
  {
    label: "01",
    title: "Audit the current path",
    description:
      "We look at how people discover you, what they see, how they inquire, and what happens after the inquiry.",
  },
  {
    label: "02",
    title: "Design the system",
    description:
      "We define the offer flow, page structure, CRM stages, follow-up logic, and the smallest useful build.",
  },
  {
    label: "03",
    title: "Build and connect",
    description:
      "We create the website, forms, pipeline, notifications, and automations so the pieces work together.",
  },
  {
    label: "04",
    title: "Measure and improve",
    description:
      "We review real signals, fix bottlenecks, and improve the parts that affect lead quality and conversion.",
  },
];

const deliverables = [
  "Clear conversion structure",
  "Responsive dark-theme interface",
  "SEO-ready page foundation",
  "Lead capture and routing",
  "CRM pipeline setup",
  "Follow-up automation",
  "Analytics and event tracking",
  "Post-launch improvement plan",
];

const honestNotes = [
  {
    title: "This is for you if",
    items: [
      "You want consistent leads",
      "You are tired of manual follow-ups",
      "You want a structured system",
    ],
  },
  {
    title: "This is NOT for you if",
    items: [
      "You want quick hacks",
      "You expect overnight results",
      "You don't take action",
    ],
  },
];

const scopeColumns = [
  {
    title: "What we actually do",
    icon: BadgeCheck,
    tone: "primary",
    items: [
      "Build and structure your system",
      "Set up lead capture and tracking",
      "Help you organize your client flow",
      "Improve conversion points",
    ],
  },
  {
    title: "What we don't do",
    icon: ShieldCheck,
    tone: "muted",
    items: [
      "We don't run ads for you",
      "We don't promise instant results",
      "We don't replace your sales process",
    ],
  },
];

export default function Page() {
  return (
    <main className="overflow-hidden bg-[#0A0A0A]">
      <ServicesHero />

      <ServicesComponentsSection />

      <section className="relative border-y border-white/10 bg-[#07111f] py-20 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Clear scope
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              What we actually do
            </h2>
            <p className="mt-5 text-base leading-7 text-muted">
              Simple, honest work around your client flow. We help structure
              the system, but we do not pretend one build fixes everything
              overnight.
            </p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {scopeColumns.map((column) => {
              const Icon = column.icon;
              const isPrimary = column.tone === "primary";

              return (
                <article
                  key={column.title}
                  className="rounded-lg border border-white/10 bg-white/[0.035] p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-semibold text-white">
                      {column.title}
                    </h3>
                  </div>

                  <div className="mt-6 space-y-3">
                    {column.items.map((item) => (
                      <div key={item} className="flex gap-3">
                        <span
                          className={
                            isPrimary
                              ? "mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                              : "mt-2 size-1.5 shrink-0 rounded-full bg-white/35"
                          }
                        />
                        <p className="text-sm leading-6 text-muted">{item}</p>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="relative border-y border-white/10 bg-[#081423] py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgb(59_130_246_/_0.14),transparent_32%)]" />

        <Container className="relative grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              How we work
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              A calm process that keeps the work clear.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted">
              We start by understanding the real lead path. Then we build the
              smallest useful system before adding extra complexity.
            </p>
          </div>

          <div className="space-y-4">
            {process.map((step) => (
              <article
                key={step.title}
                className="grid gap-4 rounded-lg border border-white/10 bg-white/[0.035] p-5 sm:grid-cols-[4.5rem_1fr]"
              >
                <span className="grid size-12 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-sm font-semibold text-primary">
                  {step.label}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative py-20 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Fit check
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              This is for you if
            </h2>
            <p className="mt-5 text-base leading-7 text-muted">
              A simple way to know if this system-focused work matches where
              your business is right now.
            </p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {honestNotes.map((note, noteIndex) => (
              <article
                key={note.title}
                className="rounded-lg border border-white/10 bg-white/[0.035] p-5 sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
                    {noteIndex === 0 ? (
                      <BadgeCheck className="size-5" aria-hidden="true" />
                    ) : (
                      <ShieldCheck className="size-5" aria-hidden="true" />
                    )}
                  </span>
                  <h3 className="text-lg font-semibold text-white">
                    {note.title}
                  </h3>
                </div>

                <div className="mt-5 space-y-3">
                  {note.items.map((item) => (
                    <div key={item} className="flex gap-3">
                      <span
                        className={
                          noteIndex === 0
                            ? "mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                            : "mt-2 size-1.5 shrink-0 rounded-full bg-white/35"
                        }
                      />
                      <p className="text-sm leading-6 text-muted">{item}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative border-t border-white/10 bg-[#07111f] py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Why this works
            </h2>
            <div className="mx-auto mt-6 max-w-2xl space-y-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">
              <p>
                Most businesses don&apos;t fail because of lack of effort.
                They fail because they don&apos;t have a system.
              </p>
              <p className="font-medium text-white">
                We focus on structure, not shortcuts.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative border-t border-white/10 bg-[#07111f] py-20 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Deliverables
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              What a typical build can include.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted">
              Scope depends on the business, but the foundation stays the
              same: clear pages, captured leads, organized pipeline, and faster
              response.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {deliverables.map((deliverable) => (
              <div
                key={deliverable}
                className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-4"
              >
                <Settings2
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <p className="text-sm leading-6 text-white/84">
                  {deliverable}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgb(59_130_246_/_0.14),transparent_32%)]" />

        <Container className="relative">
          <div className="relative overflow-hidden rounded-lg border border-primary/25 bg-[#061225] p-6 text-center shadow-[0_28px_100px_rgb(0_0_0_/_38%),0_0_52px_rgb(59_130_246_/_14%)] sm:p-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgb(59_130_246_/_0.22),transparent_34%)]" />
            <div className="relative mx-auto grid size-12 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
              <Handshake className="size-5" aria-hidden="true" />
            </div>
            <h2 className="relative mx-auto mt-5 max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Let&apos;s build your system.
            </h2>
            <p className="relative mx-auto mt-5 max-w-2xl text-base leading-7 text-muted">
              We&apos;ll show you what&apos;s missing and how to fix it.
            </p>
            <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/contact" className="h-12 w-full sm:w-auto">
                Book Free Audit
              </ButtonLink>
              <a
                href="https://wa.me/919096839022"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.045] px-5 text-sm font-semibold text-white transition-colors hover:border-primary/60 hover:bg-primary/10 sm:w-auto"
              >
                WhatsApp
                <MessageCircle className="size-4 text-primary" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
