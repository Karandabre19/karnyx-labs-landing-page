"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Database,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  MousePointerClick,
  PhoneCall,
  Share2,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, type SVGProps } from "react";
import { Container } from "@/components/ui";
import { cn } from "@/lib/utils";

const footerColumns = [
  {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/system", label: "System" },
      { href: "/services", label: "Services" },
      { href: "/case-studies", label: "Case Studies" },
    ],
  },
  {
    title: "Growth",
    links: [
      { href: "/propplus", label: "PropPlus" },
      { href: "/ai-marketing", label: "AI Marketing" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

const systemParts = [
  { label: "Traffic", icon: Globe2 },
  { label: "Capture", icon: MousePointerClick },
  { label: "CRM", icon: Database },
  { label: "Automation", icon: Bot },
  { label: "Conversion", icon: Zap },
];

const trustSignals = [
  { label: "System-first builds", icon: Workflow },
  { label: "Lead flow clarity", icon: ShieldCheck },
  { label: "Fast response paths", icon: MessageCircle },
];

const contactLinks = [
  {
    href: "mailto:karannyx@gmail.com",
    label: "Email",
    value: "karannyx@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    href: "https://wa.me/919096839022",
    label: "WhatsApp",
    value: "+91 90968 39022",
    icon: MessageCircle,
    external: true,
  },
  {
    href: "https://calendly.com/karannyx/30min",
    label: "Free Audit",
    value: "Book a system audit",
    icon: PhoneCall,
    external: true,
  },
];

const socialLinks = [
  {
    href: "https://www.linkedin.com/company/karnyx-labs",
    label: "LinkedIn",
    icon: Share2,
  },
  {
    href: "https://www.instagram.com/karnyxsolution?igsh=enN0MXZhdnN6cTVw",
    label: "Instagram",
    icon: InstagramBrandIcon,
  },
];

const footerEase = [0.16, 1, 0.3, 1] as const;

function InstagramBrandIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect
        x="4"
        y="4"
        width="16"
        height="16"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16.7" cy="7.3" r="1" fill="currentColor" />
    </svg>
  );
}

function isRouteActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Footer() {
  const pathname = usePathname();
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = footerRef.current;

    if (
      !root ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let observer: IntersectionObserver | undefined;

    const context = gsap.context(() => {
      gsap.set(".footer-reveal", { opacity: 0, y: 22 });

      gsap.to(".footer-scan", {
        xPercent: 230,
        duration: 8,
        ease: "none",
        repeat: -1,
      });

      gsap.to(".footer-glow", {
        x: 90,
        opacity: 0.78,
        duration: 4.8,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      gsap.to(".footer-grid", {
        backgroundPosition: "44px 44px",
        duration: 18,
        ease: "none",
        repeat: -1,
      });

      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) {
            return;
          }

          gsap.to(".footer-reveal", {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
            stagger: 0.08,
          });

          observer?.disconnect();
        },
        { threshold: 0.16 },
      );

      observer.observe(root);
    }, root);

    return () => {
      observer?.disconnect();
      context.revert();
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-primary/20 bg-[#05080d]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgb(59_130_246_/_0.16),transparent_28%),radial-gradient(circle_at_88%_18%,rgb(255_255_255_/_0.06),transparent_22%),linear-gradient(180deg,rgb(5_8_13_/_0.98),rgb(10_10_10_/_1))]" />
      <div className="footer-grid pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgb(255_255_255_/_0.18)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.18)_1px,transparent_1px)] [background-size:44px_44px]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden bg-primary/20">
        <span className="footer-scan absolute left-[-40%] top-0 h-px w-2/5 bg-gradient-to-r from-transparent via-primary to-transparent" />
      </div>

      <Container className="relative py-12 sm:py-14 lg:py-16">
        <div className="footer-reveal relative overflow-hidden rounded-lg border border-primary/20 bg-white/[0.035] p-5 shadow-[0_28px_90px_rgb(0_0_0_/_34%),inset_0_1px_0_rgb(255_255_255_/_0.07)] sm:p-6">
          <span className="footer-glow pointer-events-none absolute left-8 top-0 h-px w-32 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />

          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-primary/25 bg-primary/[0.08] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                <Sparkles className="size-4" aria-hidden="true" />
                Acquisition system ready
              </div>
              <h2 className="mt-5 max-w-2xl text-2xl font-semibold leading-tight text-white sm:text-3xl">
                Turn your website into a lead system people can trust.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
                Clean pages, tracked inquiries, CRM structure, and automated
                follow-up built as one connected growth engine.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/contact"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_0_34px_rgb(59_130_246_/_34%)] transition-colors hover:bg-white hover:text-background sm:w-auto"
                >
                  Get Free Audit
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="https://wa.me/919096839022"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.045] px-5 text-sm font-semibold text-white transition-colors hover:border-primary/45 hover:bg-primary/[0.1] sm:w-auto"
                >
                  WhatsApp
                  <MessageCircle className="size-4 text-primary" aria-hidden="true" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr_0.95fr]">
          <div className="footer-reveal">
            <Link
              href="/"
              className="group relative block h-14 w-60 overflow-visible transition-opacity hover:opacity-95 sm:h-16 sm:w-72"
              aria-label="KarNYX Labs home"
            >
              <span className="pointer-events-none absolute -inset-4 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
              <Image
                src="/brand/karnyx-labs-logo.png"
                alt="KarNYX Labs"
                fill
                sizes="288px"
                className="object-contain object-left"
              />
            </Link>

            <p className="mt-5 max-w-md text-sm leading-6 text-muted">
              Premium client acquisition systems for businesses that need more
              inquiries, cleaner follow-up, and a serious online presence.
            </p>

            <div className="mt-6 grid gap-2 sm:grid-cols-3 lg:max-w-xl">
              {trustSignals.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.035] px-3 py-3 text-xs font-semibold text-white/86"
                  >
                    <Icon className="size-4 text-primary" aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 overflow-hidden rounded-lg border border-white/10 bg-black/20 p-3">
              <div className="flex flex-wrap items-center gap-2">
                {systemParts.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.label} className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/[0.07] px-3 py-2 text-xs font-semibold text-white">
                        <Icon className="size-3.5 text-primary" aria-hidden="true" />
                        {item.label}
                      </span>
                      {index < systemParts.length - 1 ? (
                        <span className="hidden h-px w-4 bg-primary/45 sm:block" />
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="footer-reveal grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  {column.title}
                </p>
                <nav className="mt-4 grid gap-2" aria-label={column.title}>
                  {column.links.map((item) => {
                    const isActive = isRouteActive(pathname, item.href);

                    return (
                      <motion.div
                        key={item.href}
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.22, ease: footerEase }}
                      >
                        <Link
                          href={item.href}
                          className={cn(
                            "group relative flex h-10 items-center justify-between overflow-hidden rounded-lg border px-3 text-sm font-semibold transition-colors",
                            isActive
                              ? "border-primary/35 bg-primary/[0.12] text-white shadow-[0_0_24px_rgb(59_130_246_/_14%)]"
                              : "border-transparent bg-transparent text-muted hover:border-white/10 hover:bg-white/[0.04] hover:text-white",
                          )}
                        >
                          {isActive ? (
                            <motion.span
                              layoutId="footer-active-link"
                              className="absolute inset-y-2 left-0 w-px bg-primary shadow-[0_0_16px_rgb(59_130_246_/_85%)]"
                              transition={{ duration: 0.28, ease: footerEase }}
                            />
                          ) : null}
                          <span className="relative z-10">{item.label}</span>
                          <ArrowUpRight
                            className={cn(
                              "relative z-10 size-3.5 transition-all",
                              isActive
                                ? "translate-x-0 opacity-100 text-primary"
                                : "-translate-x-1 opacity-0 text-primary group-hover:translate-x-0 group-hover:opacity-100",
                            )}
                            aria-hidden="true"
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>
            ))}
          </div>

          <div className="footer-reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Connect
            </p>

            <div className="mt-4 grid gap-3">
              {contactLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.href}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <Link
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer" : undefined}
                      className="group flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-3 transition-colors hover:border-primary/40 hover:bg-primary/[0.08]"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-semibold uppercase tracking-[0.13em] text-muted">
                          {item.label}
                        </span>
                        <span className="mt-1 block truncate text-sm font-semibold text-white">
                          {item.value}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-4 text-primary opacity-70 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {socialLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.035] px-3 text-sm font-semibold text-muted transition-colors hover:border-primary/40 hover:bg-primary/[0.08] hover:text-white"
                    >
                      <Icon className="size-4 text-primary" aria-hidden="true" />
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="footer-reveal mt-10 flex flex-col gap-4 border-t border-white/10 pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span>(c) 2026 KarNYX Labs. All rights reserved.</span>
            <span className="hidden h-1 w-1 rounded-full bg-primary/70 sm:block" />
            <span className="inline-flex items-center gap-2 text-white/80">
              <CheckCircle2 className="size-3.5 text-primary" aria-hidden="true" />
              Built for predictable inquiry flow
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-primary/85">
            <MapPin className="size-3.5" aria-hidden="true" />
            Systems. Software. AI growth engines.
          </div>
        </div>
      </Container>
    </footer>
  );
}
