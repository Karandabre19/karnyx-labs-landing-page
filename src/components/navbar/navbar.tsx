"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/system", label: "System" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/propplus", label: "PropPlus" },
  { href: "/ai-marketing", label: "AI Marketing" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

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
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        isScrolled
          ? "border-white/10 bg-background/85 shadow-[0_12px_40px_rgb(0_0_0_/_20%)] backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <Container className="py-4">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <Link
            href="/"
            className="relative h-11 w-44 justify-self-start transition-opacity hover:opacity-85 sm:w-48"
            aria-label="KarNYX Labs home"
          >
            <Image
              src="/brand/karnyx-labs-logo.png"
              alt="KarNYX Labs"
              fill
              priority
              sizes="192px"
              className="object-contain object-left"
            />
          </Link>

          <nav
            className="hidden items-center justify-center gap-5 lg:flex xl:gap-6"
            aria-label="Main"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative py-2 text-sm font-medium transition-colors",
                  pathname === item.href ? "text-white" : "text-muted hover:text-white",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100",
                    pathname === item.href && "scale-x-100",
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-3">
            <Link
              href="/contact"
              className="hidden h-11 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_0_24px_rgb(59_130_246_/_22%)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgb(59_130_246_/_48%)] lg:inline-flex"
            >
              Get Audit
            </Link>

            <button
              type="button"
              className="grid size-11 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-primary/60 hover:bg-primary/10 lg:hidden"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsOpen((value) => !value)}
            >
              {isOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {isOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu overlay"
              className="fixed inset-0 top-[73px] z-40 bg-background/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
            />

            <motion.aside
              id="mobile-navigation"
              className="fixed right-0 top-[73px] z-50 h-[calc(100dvh-73px)] w-full max-w-sm border-l border-white/10 bg-background/95 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl lg:hidden"
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              <nav className="flex flex-col gap-1" aria-label="Mobile">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 + index * 0.03,
                      duration: 0.28,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "group relative flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium transition-colors",
                        pathname === item.href
                          ? "bg-primary/10 text-white"
                          : "text-muted hover:bg-white/[0.04] hover:text-white",
                      )}
                    >
                      {item.label}
                      <span className="h-px w-7 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="mt-6 flex h-12 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_0_28px_rgb(59_130_246_/_32%)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_38px_rgb(59_130_246_/_55%)]"
              >
                Get Audit
              </Link>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
