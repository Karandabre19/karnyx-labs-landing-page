import { PageShell } from "@/components/sections";

const items = [
  {
    title: "Workflow mapping",
    description: "Translate messy processes into clear handoffs and decisions.",
  },
  {
    title: "Automation logic",
    description: "Reduce repeat work with dependable triggers and approvals.",
  },
  {
    title: "Performance visibility",
    description: "Create simple reporting for priorities, bottlenecks, and output.",
  },
];

export default function Page() {
  return (
    <PageShell
      eyebrow="System"
      title="Operational systems built for cleaner execution."
      description="KarNYX turns business process, software, and AI into one practical operating layer."
      items={items}
    />
  );
}
