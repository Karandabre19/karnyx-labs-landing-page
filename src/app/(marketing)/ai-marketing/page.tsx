import {
  BadgeCheck,
  Bot,
  BrainCircuit,
  MessageSquareText,
  Route,
  Send,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { ButtonLink, Container } from "@/components/ui";

const systems: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: Sparkles,
    title: "Automated content",
    description:
      "Plan, draft, repurpose, and review content from one structured brand system instead of starting from zero every day.",
  },
  {
    icon: Route,
    title: "Lead nurturing",
    description:
      "Move prospects through education, proof, reminders, and offers based on where they are in the buying journey.",
  },
  {
    icon: MessageSquareText,
    title: "Smart follow-ups",
    description:
      "Trigger timely responses, next steps, and reactivation messages without relying on manual memory.",
  },
];

const futureLayers = [
  "Brand-aware content engine",
  "Lead scoring and segmentation",
  "Automated campaign feedback loops",
  "Human review before important actions",
];

export default function Page() {
  return (
    <main className="overflow-hidden">
      <section className="relative bg-background py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_74%_20%,rgb(59_130_246_/_0.18),transparent_34%),linear-gradient(180deg,rgb(11_31_58_/_0.2),rgb(10_10_10_/_0.92))]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

        <Container className="relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.08] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              <BrainCircuit className="size-4" aria-hidden="true" />
              Future vision
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              AI-Driven Marketing Systems
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              A future operating layer where content, nurturing, and follow-up
              work together as one guided acquisition system. AI helps with
              speed and consistency, while strategy and human judgment stay in
              control.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/contact" className="h-12 w-full sm:w-auto">
                Discuss AI Marketing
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
                      AI marketing command layer
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Content, nurture, follow-up
                    </p>
                  </div>
                  <span className="rounded-full border border-primary/20 bg-primary/[0.08] px-3 py-1 text-xs font-semibold text-primary">
                    Vision mode
                  </span>
                </div>

                <div className="mt-5 grid gap-3">
                  {[
                    {
                      label: "Campaign signal captured",
                      icon: Send,
                    },
                    {
                      label: "Audience segment matched",
                      icon: Bot,
                    },
                    {
                      label: "Follow-up sequence prepared",
                      icon: Workflow,
                    },
                  ].map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="grid grid-cols-[2.75rem_1fr_auto] items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3"
                      >
                        <span className="grid size-11 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {item.label}
                          </p>
                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                            <span
                              className="block h-full rounded-full bg-primary"
                              style={{ width: `${52 + index * 18}%` }}
                            />
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-primary">
                          0{index + 1}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-lg border border-white/10 bg-primary/[0.055] p-4">
                  <p className="text-sm font-semibold text-white">
                    Human approval layer
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    AI accelerates the work. KarNYX keeps positioning, offer,
                    and conversion logic intentional.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative bg-[#081423] py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgb(59_130_246_/_0.14),transparent_34%)]" />

        <Container className="relative">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              System direction
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              The future is not random AI tools. It is one marketing system
              that learns from every touchpoint.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted">
              AI becomes useful when it is connected to your offer, your
              audience, your CRM, and your follow-up process. The goal is not
              more output. The goal is better movement from attention to
              qualified conversation.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {systems.map((system) => {
              const Icon = system.icon;

              return (
                <article
                  key={system.title}
                  className="group rounded-lg border border-white/10 bg-white/[0.035] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_0_34px_rgb(59_130_246_/_14%)]"
                >
                  <span className="grid size-12 place-items-center rounded-lg border border-primary/25 bg-primary/[0.07] text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-white">
                    {system.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {system.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="relative bg-background py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgb(59_130_246_/_0.12),transparent_32%)]" />

        <Container className="relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Future vision
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              A marketing layer that can plan, respond, and improve without
              losing brand control.
            </h2>
          </div>

          <div className="rounded-lg border border-primary/20 bg-primary/[0.055] p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {futureLayers.map((layer, index) => (
                <div
                  key={layer}
                  className="flex items-center gap-3 rounded-lg border border-white/10 bg-background/65 p-4"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/[0.1] text-primary">
                    <BadgeCheck className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary/75">
                      Layer 0{index + 1}
                    </p>
                    <p className="mt-1 text-sm text-white">{layer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
