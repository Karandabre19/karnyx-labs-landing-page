import Link from "next/link";
import {
  BadgeCheck,
  CalendarCheck2,
  CheckCircle2,
  Clock3,
  Mail,
  Send,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { ButtonLink, Container, FloatingSocialCtas } from "@/components/ui";

const auditSteps: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: Workflow,
    title: "Map the current journey",
    description:
      "We look at how people discover you, trust you, contact you, and move through follow-up.",
  },
  {
    icon: CheckCircle2,
    title: "Find the leakage points",
    description:
      "We identify where leads are dropping because of weak pages, missing capture, slow response, or manual handoff.",
  },
  {
    icon: Send,
    title: "Define the system plan",
    description:
      "You leave with a clear view of what needs to be installed first and what can wait.",
  },
];

const timeSlots = ["10:00 AM", "12:30 PM", "03:00 PM"];

export default function Page() {
  return (
    <main className="overflow-hidden">
      <section className="relative bg-background py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgb(59_130_246_/_0.2),transparent_34%),linear-gradient(180deg,rgb(11_31_58_/_0.22),rgb(10_10_10_/_0.94))]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

        <Container className="relative grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.08] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              <BadgeCheck className="size-4" aria-hidden="true" />
              Free system audit
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Book Your System Audit
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Bring your website, current lead flow, and business goal. We will
              show you where clients are being lost and what system needs to be
              installed to fix the gap.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {["30 min", "Clear diagnosis", "No pitch deck"].map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm font-semibold text-white"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <ButtonLink
                href="https://calendly.com/karannyx/30min"
                className="h-12 w-full sm:w-auto"
              >
                Book Your System Audit
              </ButtonLink>
              <ButtonLink
                href="mailto:karannyx@gmail.com"
                variant="secondary"
                className="h-12 w-full sm:w-auto"
              >
                <Mail className="size-4" aria-hidden="true" />
                Email Us
              </ButtonLink>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative rounded-lg border border-white/10 bg-white/[0.035] p-4 shadow-[0_24px_90px_rgb(0_0_0_/_32%)]">
              <div className="rounded-lg border border-primary/20 bg-background/82 p-4">
                <div className="flex flex-col gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Calendly embed placeholder
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Replace with live Calendly iframe when ready
                    </p>
                  </div>
                  <span className="w-fit rounded-full border border-primary/20 bg-primary/[0.08] px-3 py-1 text-xs font-semibold text-primary">
                    Audit calendar
                  </span>
                </div>

                <div className="mt-5 grid gap-4 lg:grid-cols-[0.8fr_1fr]">
                  <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center gap-3">
                      <span className="grid size-11 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
                        <CalendarCheck2 className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          System Audit
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          30 minute strategy call
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 rounded-lg border border-white/10 bg-background/70 p-4">
                      <div className="grid grid-cols-7 gap-2 text-center text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-muted">
                        {["M", "T", "W", "T", "F", "S", "S"].map(
                          (day, index) => (
                            <span key={`${day}-${index}`}>{day}</span>
                          ),
                        )}
                      </div>
                      <div className="mt-3 grid grid-cols-7 gap-2">
                        {Array.from({ length: 28 }, (_, index) => {
                          const day = index + 1;
                          const active = [8, 12, 17, 23].includes(day);

                          return (
                            <span
                              key={day}
                              className={
                                active
                                  ? "grid aspect-square place-items-center rounded-lg bg-primary text-xs font-semibold text-white shadow-[0_0_18px_rgb(59_130_246_/_26%)]"
                                  : "grid aspect-square place-items-center rounded-lg bg-white/[0.04] text-xs text-muted"
                              }
                            >
                              {day}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-sm font-semibold text-white">
                      Available placeholders
                    </p>
                    <div className="mt-4 space-y-3">
                      {timeSlots.map((slot) => (
                        <Link
                          key={slot}
                          href="https://calendly.com/karannyx/30min"
                          className="flex items-center justify-between rounded-lg border border-white/10 bg-background/70 px-4 py-3 text-sm text-muted transition-colors hover:border-primary/45 hover:bg-primary/[0.08] hover:text-white"
                        >
                          <span>{slot}</span>
                          <span className="text-xs font-semibold text-primary">
                            Select
                          </span>
                        </Link>
                      ))}
                    </div>

                    <div className="mt-5 rounded-lg border border-primary/20 bg-primary/[0.055] p-4">
                      <p className="text-sm font-semibold text-white">
                        What to prepare
                      </p>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        Current website, lead source, follow-up process, and the
                        business outcome you want to improve.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative bg-[#081423] py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgb(59_130_246_/_0.14),transparent_34%)]" />

        <Container className="relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              What the audit covers
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              A focused diagnosis of the system between attention and revenue.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted">
              The audit is built to find practical fixes, not create a generic
              marketing report. The goal is clarity on what to build next.
            </p>
          </div>

          <div className="space-y-4">
            {auditSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.title}
                  className="grid grid-cols-[2.75rem_1fr] gap-4 rounded-lg border border-white/10 bg-white/[0.035] p-5"
                >
                  <span className="grid size-11 place-items-center rounded-lg border border-primary/25 bg-primary/[0.07] text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary/80">
                      Step 0{index + 1}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {step.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="relative bg-background py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgb(59_130_246_/_0.12),transparent_32%)]" />

        <Container className="relative">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="rounded-lg border border-white/10 bg-white/[0.035] p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Prefer email?
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Send your website, current bottleneck, and business goal.
                  </p>
                </div>
                <Link
                  href="mailto:karannyx@gmail.com"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 text-sm font-semibold text-muted transition-colors hover:border-primary/45 hover:bg-primary/[0.08] hover:text-white"
                >
                  <Mail className="size-4 text-primary" aria-hidden="true" />
                  karannyx@gmail.com
                </Link>
              </div>
            </div>

            <div className="rounded-lg border border-primary/20 bg-primary/[0.06] p-5 text-sm leading-6 text-muted lg:max-w-sm">
              <div className="mb-3 flex items-center gap-2 text-white">
                <Clock3 className="size-4 text-primary" aria-hidden="true" />
                <span className="font-semibold">Fast context helps.</span>
              </div>
              Share your current lead source and where the drop-off feels most
              painful.
            </div>
          </div>
        </Container>
      </section>

      <FloatingSocialCtas />
    </main>
  );
}
