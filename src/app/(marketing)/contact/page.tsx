import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeCheck,
  CheckCircle2,
  Clock3,
  Mail,
  Send,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { ContactAuditForm } from "@/components/contact";
import { ButtonLink, Container } from "@/components/ui";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://karnyxlabs.com";
const contactPageUrl = `${siteUrl}/contact`;
const calendlyBookingUrl = "https://calendly.com/karannyx/30min";
const contactDescription =
  "Book a free KarNYX Labs system audit to find missing lead capture, follow-up, CRM, and conversion gaps in your client acquisition flow.";

export const metadata: Metadata = {
  title: "Book a Free System Audit | KarNYX Labs",
  description: contactDescription,
  keywords: [
    "free system audit",
    "client acquisition audit",
    "website conversion audit",
    "lead capture audit",
    "CRM follow up system",
    "KarNYX Labs contact",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Book a Free System Audit | KarNYX Labs",
    description: contactDescription,
    url: "/contact",
    siteName: "KarNYX Labs",
    type: "website",
    images: [
      {
        url: "/brand/karnyx-labs-logo.png",
        width: 1101,
        height: 366,
        alt: "KarNYX Labs system audit",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Free System Audit | KarNYX Labs",
    description: contactDescription,
    images: ["/brand/karnyx-labs-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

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

const calendlyUrl =
  `${calendlyBookingUrl}?hide_event_type_details=1&hide_gdpr_banner=1&background_color=0a0a0a&text_color=ffffff&primary_color=3b82f6`;

const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "KarNYX Labs",
      url: siteUrl,
      logo: `${siteUrl}/brand/karnyx-icon.png`,
      email: "karannyx@gmail.com",
      sameAs: [
        "https://www.instagram.com/karnyxsolution?igsh=enN0MXZhdnN6cTVw",
        "https://www.linkedin.com/company/karnyx-labs",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: "karannyx@gmail.com",
          telephone: "+91-9096839022",
          availableLanguage: ["English", "Hindi"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "KarNYX Labs",
      url: siteUrl,
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    {
      "@type": "ContactPage",
      "@id": `${contactPageUrl}#contact-page`,
      name: "Book a Free System Audit",
      url: contactPageUrl,
      description: contactDescription,
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      about: {
        "@id": `${siteUrl}/#organization`,
      },
      potentialAction: {
        "@type": "ReserveAction",
        name: "Book a free system audit",
        target: calendlyBookingUrl,
      },
    },
    {
      "@type": "Service",
      "@id": `${contactPageUrl}#system-audit`,
      name: "Free System Audit",
      serviceType: "Client acquisition system audit",
      provider: {
        "@id": `${siteUrl}/#organization`,
      },
      areaServed: "Worldwide",
      description:
        "A focused audit to identify missing lead capture, tracking, follow-up, and conversion points.",
    },
  ],
};

export default function Page() {
  return (
    <main className="overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="relative bg-background py-14 sm:py-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgb(59_130_246_/_0.2),transparent_34%),linear-gradient(180deg,rgb(11_31_58_/_0.22),rgb(10_10_10_/_0.94))]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

        <Container className="relative grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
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
                href={calendlyBookingUrl}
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
            <div className="relative rounded-lg border border-white/10 bg-white/[0.035] p-3 shadow-[0_24px_90px_rgb(0_0_0_/_32%)]">
              <div className="overflow-hidden rounded-lg border border-primary/20 bg-background/82">
                <div className="flex flex-col gap-3 border-b border-white/10 p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Live Calendly booking
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Choose a time that works for your system audit.
                    </p>
                  </div>
                  <Link
                    href={calendlyBookingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-fit rounded-lg border border-primary/25 bg-primary/[0.08] px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                  >
                    Open full calendar
                  </Link>
                </div>

                <div className="bg-[#0A0A0A]">
                  <iframe
                    src={calendlyUrl}
                    title="Book a KarNYX Labs system audit on Calendly"
                    className="h-[540px] w-full border-0 sm:h-[580px] lg:h-[560px] xl:h-[600px]"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative bg-background py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgb(59_130_246_/_0.12),transparent_32%)]" />

        <Container className="relative max-w-5xl">
          <ContactAuditForm />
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
    </main>
  );
}
