import { PageShell } from "@/components/sections";

const items = [
  {
    title: "Web platforms",
    description: "Marketing sites, product pages, and conversion-focused builds.",
  },
  {
    title: "Custom software",
    description: "Internal tools, portals, and workflow products shaped around real use.",
  },
  {
    title: "AI enablement",
    description: "Research, content, support, and operations automation with oversight.",
  },
];

export default function Page() {
  return (
    <PageShell
      eyebrow="Services"
      title="Strategy, software, and AI execution under one roof."
      description="A focused service stack for founders and operators who need systems that ship and keep improving."
      items={items}
    />
  );
}
