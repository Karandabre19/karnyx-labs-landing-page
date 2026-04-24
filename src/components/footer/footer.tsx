"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MessageCircle, Share2 } from "lucide-react";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { Container } from "@/components/ui";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/system", label: "System" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/propplus", label: "PropPlus" },
  { href: "/ai-marketing", label: "AI Marketing" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  {
    href: "https://www.linkedin.com/company/karnyx-labs",
    label: "LinkedIn",
    icon: Share2,
  },
  {
    href: "https://www.instagram.com/karnyxsolution/",
    label: "Instagram",
    icon: MessageCircle,
  },
];

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const scanLineRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let observer: IntersectionObserver | undefined;

    const ctx = gsap.context(() => {
      gsap.set(".footer-reveal", { opacity: 0, y: 18 });

      if (scanLineRef.current) {
        gsap.fromTo(
          scanLineRef.current,
          { xPercent: -125 },
          {
            xPercent: 360,
            duration: 6.5,
            ease: "none",
            repeat: -1,
          },
        );
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) {
            return;
          }

          gsap.to(".footer-reveal", {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.08,
          });

          observer?.disconnect();
        },
        { threshold: 0.18 },
      );

      if (footerRef.current) {
        observer.observe(footerRef.current);
      }
    }, footerRef);

    return () => {
      observer?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-primary/20 bg-[#05080d]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgb(59_130_246_/_0.12),transparent_28%),linear-gradient(180deg,rgb(11_31_58_/_0.28),rgb(5_8_13_/_0.98))]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden bg-white/10">
        <span
          ref={scanLineRef}
          className="absolute left-0 top-0 h-px w-1/3 bg-gradient-to-r from-transparent via-primary to-transparent"
        />
      </div>

      <Container className="relative py-10 sm:py-12">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="footer-reveal">
            <Link
              href="/"
              className="relative block h-11 w-48 transition-opacity hover:opacity-85"
              aria-label="KarNYX Labs home"
            >
              <Image
                src="/brand/karnyx-labs-logo.png"
                alt="KarNYX Labs"
                fill
                sizes="192px"
                className="object-contain object-left"
              />
            </Link>

            <p className="mt-5 max-w-md text-sm leading-6 text-muted">
              Client acquisition systems built around traffic, capture, CRM,
              automation, and conversion.
            </p>

            <Link
              href="mailto:karannyx@gmail.com"
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-sm text-muted transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-white"
            >
              <Mail className="size-4 text-primary" aria-hidden="true" />
              Karannyx@gmail.com
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-[1fr_0.72fr] lg:justify-self-end">
            <div className="footer-reveal">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Navigation
              </p>
              <nav
                className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3 sm:min-w-[22rem]"
                aria-label="Footer"
              >
                {footerLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group relative w-fit text-sm text-muted transition-colors hover:text-white"
                  >
                    {item.label}
                    <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
                  </Link>
                ))}
              </nav>
            </div>

            <div className="footer-reveal">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Social
              </p>
              <div className="mt-4 space-y-2">
                {socialLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-10 items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-sm text-muted transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-white hover:shadow-[0_0_22px_rgb(59_130_246_/_10%)]"
                    >
                      <span>{item.label}</span>
                      <Icon
                        className="size-4 text-primary"
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="footer-reveal mt-10 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>(c) 2026 KarNYX Labs. All rights reserved.</p>
          <p className="text-primary/80">
            Systems. Software. AI growth engines.
          </p>
        </div>
      </Container>
    </footer>
  );
}
