import { Container } from "@/components/ui";

type PageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  items?: Array<{
    title: string;
    description: string;
  }>;
};

export function PageShell({
  eyebrow,
  title,
  description,
  items = [],
}: PageShellProps) {
  return (
    <main className="py-20 sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-primary">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-white">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted">{description}</p>
        </div>

        {items.length > 0 ? (
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {items.map((item) => (
              <article
                key={item.title}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-6"
              >
                <h2 className="text-lg font-semibold text-white">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        ) : null}
      </Container>
    </main>
  );
}
