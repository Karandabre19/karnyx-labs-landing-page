"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ArrowRight, Menu, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui";
import { cn } from "@/lib/utils";

const navItems = [
  {
    href: "/",
    label: "Home",
    description: "Main acquisition overview",
  },
  {
    href: "/system",
    label: "System",
    description: "How the engine works",
  },
  {
    href: "/services",
    label: "Services",
    description: "Build and execution stack",
  },
  {
    href: "/case-studies",
    label: "Case Studies",
    description: "Proof and project notes",
  },
  {
    href: "/propplus",
    label: "PropPlus",
    description: "Property workflow product",
  },
  {
    href: "/ai-marketing",
    label: "AI Marketing",
    description: "Automation vision layer",
  },
  {
    href: "/blog",
    label: "Blog",
    description: "Conversion playbooks",
  },
  {
    href: "/contact",
    label: "Contact",
    description: "Start a system audit",
  },
];

const navEase = [0.16, 1, 0.3, 1] as const;

function isRouteActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useEffect(() => {
    const root = headerRef.current;

    if (
      !root ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const context = gsap.context(() => {
      gsap.to(".navbar-scan", {
        xPercent: 180,
        duration: 8,
        ease: "none",
        repeat: -1,
      });

      gsap.to(".navbar-glow", {
        x: 72,
        opacity: 0.74,
        duration: 4.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }, root);

    return () => context.revert();
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 8);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <motion.header
      ref={headerRef}
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: navEase }}
      className={cn(
        "sticky top-0 z-[80] border-b transition-colors duration-300",
        isScrolled
          ? "border-primary/25 bg-[#05080d]/90 shadow-[0_16px_48px_rgb(0_0_0_/_34%)] backdrop-blur-2xl"
          : "border-white/10 bg-[#05080d]/74 backdrop-blur-xl",
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden bg-primary/20">
        <span className="navbar-scan absolute left-[-40%] top-0 h-px w-2/5 bg-gradient-to-r from-transparent via-primary to-transparent" />
      </div>

      <Container className="py-3">
        <div className="relative grid min-h-16 grid-cols-[auto_1fr_auto] items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-3 shadow-[inset_0_1px_0_rgb(255_255_255_/_0.06)] sm:px-4">
          <span className="navbar-glow pointer-events-none absolute left-6 top-0 h-px w-28 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />

          <Link
            href="/"
            className="group relative h-12 w-52 overflow-visible transition-opacity hover:opacity-95 sm:h-14 sm:w-60 xl:w-64"
            aria-label="KarNYX Labs home"
          >
            <span className="pointer-events-none absolute -inset-3 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
            <Image
              src="/brand/karnyx-labs-logo.png"
              alt="KarNYX Labs"
              fill
              priority
              sizes="256px"
              className="object-contain object-left"
            />
          </Link>

          <nav
            className="hidden items-center justify-center lg:flex"
            aria-label="Main"
            onMouseLeave={() => setHoveredHref(null)}
          >
            <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-black/24 p-1">
              {navItems.map((item) => {
                const isActive = isRouteActive(pathname, item.href);
                const isHovered = hoveredHref === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onFocus={() => setHoveredHref(item.href)}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    className={cn(
                      "group relative flex h-10 items-center rounded-lg px-3 text-sm font-semibold transition-colors",
                      isActive ? "text-white" : "text-muted hover:text-white",
                    )}
                  >
                    {isHovered ? (
                      <motion.span
                        layoutId="desktop-nav-hover"
                        className="absolute inset-0 rounded-lg border border-white/10 bg-white/[0.055]"
                        transition={{ duration: 0.24, ease: navEase }}
                      />
                    ) : null}
                    {isActive ? (
                      <motion.span
                        layoutId="desktop-nav-active"
                        className="absolute inset-0 rounded-lg border border-primary/35 bg-primary/[0.12] shadow-[0_0_26px_rgb(59_130_246_/_22%)]"
                        transition={{ duration: 0.28, ease: navEase }}
                      />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                    {isActive ? (
                      <span className="absolute inset-x-3 bottom-1 z-10 h-px bg-primary shadow-[0_0_14px_rgb(59_130_246_/_85%)]" />
                    ) : null}
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="flex items-center justify-end gap-2">
            <motion.div
              className="hidden lg:block"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_0_30px_rgb(59_130_246_/_34%)] transition-colors hover:bg-white hover:text-background"
              >
                Get Audit
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.button
              type="button"
              className="grid size-12 place-items-center rounded-lg border border-white/10 bg-white/[0.045] text-white shadow-[0_0_22px_rgb(59_130_246_/_12%)] transition-colors hover:border-primary/60 hover:bg-primary/10 lg:hidden"
              aria-label={
                isOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsOpen((value) => !value)}
              whileTap={{ scale: 0.95 }}
            >
              {isOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </motion.button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {isOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu overlay"
              className="fixed inset-0 top-[88px] z-[70] bg-black/64 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setIsOpen(false)}
            />

            <motion.aside
              id="mobile-navigation"
              className="fixed inset-x-4 top-[88px] z-[80] max-h-[calc(100dvh-104px)] overflow-auto rounded-xl border border-primary/20 bg-[#05080d]/96 p-4 shadow-[0_24px_90px_rgb(0_0_0_/_54%),0_0_46px_rgb(59_130_246_/_15%)] backdrop-blur-2xl lg:hidden"
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.32, ease: navEase }}
            >
              <div className="mb-4 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.035] px-3 py-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-lg border border-primary/25 bg-primary/[0.08] text-primary">
                    <ShieldCheck className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      KarNYX Labs
                    </p>
                    <p className="text-xs text-muted">System navigation</p>
                  </div>
                </div>
                <span className="size-2 rounded-full bg-primary shadow-[0_0_18px_rgb(59_130_246_/_80%)]" />
              </div>

              <nav className="grid gap-2" aria-label="Mobile">
                {navItems.map((item, index) => {
                  const isActive = isRouteActive(pathname, item.href);

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.04 + index * 0.035,
                        duration: 0.3,
                        ease: navEase,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "group relative flex items-center justify-between rounded-lg border px-3 py-3 transition-colors",
                          isActive
                            ? "border-primary/35 bg-primary/[0.11] text-white shadow-[0_0_24px_rgb(59_130_246_/_16%)]"
                            : "border-white/10 bg-white/[0.035] text-muted hover:border-primary/35 hover:bg-primary/[0.08] hover:text-white",
                        )}
                      >
                        <span>
                          <span className="block text-sm font-semibold">
                            {item.label}
                          </span>
                          <span className="mt-1 block text-xs text-muted">
                            {item.description}
                          </span>
                        </span>
                        <span
                          className={cn(
                            "grid size-8 place-items-center rounded-lg border transition-colors",
                            isActive
                              ? "border-primary/35 bg-primary/[0.12] text-primary"
                              : "border-white/10 bg-black/20 text-muted group-hover:border-primary/30 group-hover:text-primary",
                          )}
                        >
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36, duration: 0.3, ease: navEase }}
              >
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="mt-4 flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_0_32px_rgb(59_130_246_/_40%)] transition-colors hover:bg-white hover:text-background"
                >
                  Get Audit
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </motion.div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
