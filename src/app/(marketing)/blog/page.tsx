import { PageShell } from "@/components/sections";

const items = [
  {
    title: "Systems thinking",
    description: "Notes on operations, execution models, and software leverage.",
  },
  {
    title: "AI workflows",
    description: "Practical ways to apply automation without creating busywork.",
  },
  {
    title: "Growth builds",
    description: "Breakdowns on websites, funnels, and campaign infrastructure.",
  },
];

export default function Page() {
  return (
    <PageShell
      eyebrow="Blog"
      title="Ideas on building sharper business systems."
      description="Articles and playbooks from KarNYX on software, AI, operations, and marketing."
      items={items}
    />
  );
}
