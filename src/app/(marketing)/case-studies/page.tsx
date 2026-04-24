import { PageShell } from "@/components/sections";

const items = [
  {
    title: "Lead systems",
    description: "Capture, qualification, and follow-up flows for service businesses.",
  },
  {
    title: "Ops dashboards",
    description: "Centralized visibility for delivery, pipeline, and accountability.",
  },
  {
    title: "AI campaigns",
    description: "Repeatable content and campaign systems backed by data signals.",
  },
];

export default function Page() {
  return (
    <PageShell
      eyebrow="Case Studies"
      title="Proof of work across systems, sites, and growth loops."
      description="A home for selected project breakdowns, outcomes, and build decisions."
      items={items}
    />
  );
}
