import {
  BadgeCheck,
  BellRing,
  Building2,
  CalendarCheck2,
  CreditCard,
  Database,
  LayoutDashboard,
  TriangleAlert,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { ButtonLink, Container } from "@/components/ui";

const problemPoints = [
  "Tenant records live across registers, WhatsApp chats, and memory.",
  "Bookings change quickly, but room status is not always visible to the team.",
  "Payments, dues, owner reporting, and follow-ups become manual every month.",
];

const features: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: UsersRound,
    title: "Tenant tracking",
    description:
      "Keep resident details, move-ins, documents, dues, and communication history in one place.",
  },
  {
    icon: CalendarCheck2,
    title: "Booking system",
    description:
      "Track room availability, upcoming check-ins, stay duration, and booking status without confusion.",
  },
  {
    icon: CreditCard,
    title: "Payment management",
    description:
      "Monitor rent, deposits, pending dues, reminders, and collection status from one operating view.",
  },
  {
    icon: LayoutDashboard,
    title: "Owner dashboard",
    description:
      "Give owners a clean view of occupancy, revenue, collections, and property performance.",
  },
];

const dashboardStats = [
  { label: "Occupancy", value: "87%" },
  { label: "Pending dues", value: "12" },
  { label: "Bookings", value: "34" },
];

export default function Page() {
  return (
    <main className="overflow-hidden">
      <section className="relative bg-background py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgb(59_130_246_/_0.18),transparent_34%),linear-gradient(180deg,rgb(11_31_58_/_0.18),rgb(10_10_10_/_0.9))]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

        <Container className="relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.08] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              <BadgeCheck className="size-4" aria-hidden="true" />
              Launching Soon
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              PropPlus - Smart Management System for PGs, Hotels & BnBs
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              A focused operating system for property businesses that need
              tenant visibility, booking control, payment clarity, and owner
              reporting without spreadsheet chaos.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/contact" className="h-12 w-full sm:w-auto">
                Join Early Access
              </ButtonLink>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative rounded-lg border border-white/10 bg-white/[0.035] p-4 shadow-[0_24px_90px_rgb(0_0_0_/_32%)]">
              <div className="rounded-lg border border-primary/20 bg-background/80 p-4">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Property command center
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      PGs, Hotels & BnBs
                    </p>
                  </div>
                  <span className="rounded-full border border-primary/20 bg-primary/[0.08] px-3 py-1 text-xs font-semibold text-primary">
                    Live view
                  </span>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {dashboardStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-white/10 bg-white/[0.035] p-4"
                    >
                      <p className="text-xs text-muted">{stat.label}</p>
                      <p className="mt-2 text-2xl font-semibold text-primary">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 space-y-3">
                  {[
                    "Room 204 check-in confirmed",
                    "Rent reminder queued",
                    "Owner report generated",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.025] p-3"
                    >
                      <span className="grid size-9 place-items-center rounded-lg bg-primary/[0.1] text-primary">
                        <BellRing className="size-4" aria-hidden="true" />
                      </span>
                      <span className="text-sm text-muted">{item}</span>
                    </div>
                  ))}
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
              Problem in property management
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Property teams lose time when every critical detail lives in a
              different place.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted">
              PGs, hotels, and BnBs run on fast updates. A missed booking, late
              payment, or unclear room status can quickly turn into operational
              leakage.
            </p>
          </div>

          <div className="space-y-4">
            {problemPoints.map((point, index) => (
              <article
                key={point}
                className="grid grid-cols-[2.75rem_1fr] gap-4 rounded-lg border border-white/10 bg-white/[0.035] p-5"
              >
                <span className="grid size-11 place-items-center rounded-lg border border-primary/25 bg-primary/[0.07] text-primary">
                  {index === 0 ? (
                    <Database className="size-5" aria-hidden="true" />
                  ) : index === 1 ? (
                    <Building2 className="size-5" aria-hidden="true" />
                  ) : (
                    <TriangleAlert className="size-5" aria-hidden="true" />
                  )}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary/80">
                    Gap 0{index + 1}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">{point}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative bg-background py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_8%,rgb(59_130_246_/_0.12),transparent_32%)]" />

        <Container className="relative">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Features
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              One system for the daily work behind rooms, tenants, payments,
              and owners.
            </h2>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="group rounded-lg border border-white/10 bg-white/[0.035] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_0_34px_rgb(59_130_246_/_14%)]"
                >
                  <div className="flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-primary/25 bg-primary/[0.07] text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {feature.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-muted">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="relative bg-[#07111f] py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgb(59_130_246_/_0.2),transparent_34%)]" />

        <Container className="relative">
          <div className="rounded-lg border border-primary/20 bg-primary/[0.06] p-6 text-center shadow-[0_24px_90px_rgb(0_0_0_/_30%)] sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Launching Soon
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Want PropPlus ready for your PG, hotel, or BnB operation?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted">
              Join early access and help shape the workflows before launch.
            </p>
            <div className="mt-8 flex justify-center">
              <ButtonLink href="/contact" className="h-12">
                Join Early Access
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
