import type { Metadata } from "next";
import {
  CheckCircle2,
  ClipboardList,
  Gauge,
  GitBranch,
  LineChart,
  LockKeyhole,
  Route,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  SystemBrokenSection,
  SystemComponentsSection,
  SystemFinalCtaSection,
  SystemHero,
  SystemOutcomeSection,
  SystemProofSection,
  SystemVisualPipelineSection,
} from "@/components/system";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "System | KarNYX Labs",
  description:
    "A structured look at the KarNYX operating system for lead capture, workflow automation, follow-up, and performance visibility.",
};

const systemLayers: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: Route,
    title: "Acquisition path",
    description:
      "Clarify how visitors move from first touch to inquiry, booking, or qualified sales conversation.",
  },
  {
    icon: Workflow,
    title: "Workflow logic",
    description:
      "Convert scattered manual steps into dependable triggers, ownership, and follow-up rules.",
  },
  {
    icon: LineChart,
    title: "Performance view",
    description:
      "Track the points that matter: lead source, response speed, conversion stage, and bottlenecks.",
  },
];

const buildPhases = [
  {
    label: "Map",
    title: "Find the current leakage",
    description:
      "We document how attention, inquiries, handoffs, and follow-up currently work across your business.",
  },
  {
    label: "Install",
    title: "Build the minimum reliable system",
    description:
      "We connect the page, forms, CRM, notifications, and automations needed to stop avoidable lead loss.",
  },
  {
    label: "Improve",
    title: "Measure and refine the path",
    description:
      "We review what the system shows, then improve the offer, page flow, and operational response.",
  },
];

const operatingRules = [
  "One primary conversion path per page",
  "Every lead lands in a visible pipeline",
  "Follow-up starts while intent is still warm",
  "Proof appears before the visitor has to ask",
  "Manual work remains only where human judgment matters",
  "Performance is reviewed by stage, not by guesswork",
];

export default function Page() {
  return (
    <main className="bg-[#0A0A0A]">
      <SystemHero />

      <section
        id="system-map"
        className="scroll-mt-24 border-b border-white/10 py-20 sm:py-24"
      >
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              System map
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Three layers that turn online attention into managed execution.
            </h2>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {systemLayers.map((layer) => {
              const Icon = layer.icon;

              return (
                <article
                  key={layer.title}
                  className="group rounded-lg border border-white/10 bg-white/[0.035] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
                >
                  <span className="grid size-12 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-white">
                    {layer.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {layer.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <SystemBrokenSection />

      <SystemVisualPipelineSection />

      <SystemComponentsSection />

      <SystemOutcomeSection />

      <SystemProofSection />

      <section className="border-b border-white/10 bg-[#081423] py-20 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Build sequence
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Minimal first, then measurable improvement.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted">
              Premium systems stay focused. We install the smallest dependable
              path first, then improve it with evidence.
            </p>
          </div>

          <div className="space-y-4">
            {buildPhases.map((phase, index) => (
              <article
                key={phase.title}
                className="grid gap-4 rounded-lg border border-white/10 bg-white/[0.035] p-5 sm:grid-cols-[4.5rem_1fr]"
              >
                <div className="flex items-center gap-3 sm:block">
                  <span className="grid size-12 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-sm font-semibold text-primary">
                    0{index + 1}
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:mt-3">
                    {phase.label}
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {phase.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Operating rules
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Clear rules keep the system calm, useful, and easy to maintain.
            </h2>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {operatingRules.map((rule) => (
                <div
                  key={rule}
                  className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-6 text-white/84">{rule}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.035] p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: ClipboardList, label: "Process", value: "Mapped" },
                { icon: GitBranch, label: "Handoffs", value: "Defined" },
                { icon: Gauge, label: "Speed", value: "Measured" },
                { icon: LockKeyhole, label: "Control", value: "Protected" },
              ].map((metric) => {
                const Icon = metric.icon;

                return (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-white/10 bg-background/70 p-4"
                  >
                    <span className="grid size-11 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <p className="mt-4 text-sm text-muted">{metric.label}</p>
                    <p className="mt-1 text-xl font-semibold text-white">
                      {metric.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <SystemFinalCtaSection />
    </main>
  );
}
