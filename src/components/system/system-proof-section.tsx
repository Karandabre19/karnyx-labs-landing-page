import { BadgeCheck, CalendarDays, ClipboardCheck, MessageSquareText } from "lucide-react";
import { Container } from "@/components/ui";

const proofPoints = [
  {
    icon: CalendarDays,
    text: "Built in 5 days",
  },
  {
    icon: ClipboardCheck,
    text: "Structured lead capture",
  },
  {
    icon: MessageSquareText,
    text: "Improved inquiry flow",
  },
];

export function SystemProofSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0A0A0A] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgb(59_130_246_/_0.14),transparent_32%)]" />

      <Container className="relative grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Trust and proof
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            A system is easier to trust when the work is clear.
          </h2>
          <p className="mt-5 text-base leading-7 text-muted">
            The goal is not decoration. The goal is a practical build that
            captures demand, organizes inquiries, and makes response easier.
          </p>
        </div>

        <article className="group rounded-lg border border-white/10 bg-white/[0.035] p-4 shadow-[0_24px_90px_rgb(0_0_0_/_28%)] transition-all duration-300 hover:scale-[1.015] hover:border-primary/40 hover:shadow-[0_0_42px_rgb(59_130_246_/_15%),0_24px_90px_rgb(0_0_0_/_32%)] sm:p-6">
          <div className="rounded-lg border border-primary/20 bg-background/76 p-5">
            <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.08] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  <BadgeCheck className="size-4" aria-hidden="true" />
                  Case card
                </div>
                <h3 className="mt-4 text-2xl font-semibold leading-tight text-white">
                  Clinic Growth System
                </h3>
              </div>
              <span className="w-fit rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Example build
              </span>
            </div>

            <div className="mt-5 grid gap-3">
              {proofPoints.map((point) => {
                const Icon = point.icon;

                return (
                  <div
                    key={point.text}
                    className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-4"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <p className="text-sm font-semibold text-white">
                      {point.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </article>
      </Container>
    </section>
  );
}
