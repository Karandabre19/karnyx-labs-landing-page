"use client";

import { MessageCircle } from "lucide-react";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type WhatsAppMagneticButtonProps = {
  className?: string;
  label?: string;
  showNumber?: boolean;
  variant?: "floating" | "inline";
};

const whatsappHref = "https://wa.me/919096839022";
const phoneLabel = "+91-9096839022";

export function WhatsAppMagneticButton({
  className,
  label = "WhatsApp",
  showNumber = false,
  variant = "inline",
}: WhatsAppMagneticButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement | null>(null);
  const glowRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const button = buttonRef.current;

    if (
      !button ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const moveX = gsap.quickTo(button, "x", {
      duration: 0.35,
      ease: "power3.out",
    });
    const moveY = gsap.quickTo(button, "y", {
      duration: 0.35,
      ease: "power3.out",
    });
    const scale = gsap.quickTo(button, "scale", {
      duration: 0.28,
      ease: "power3.out",
    });
    const glowScale = glowRef.current
      ? gsap.quickTo(glowRef.current, "scale", {
          duration: 0.32,
          ease: "power3.out",
        })
      : undefined;

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = button.getBoundingClientRect();
      const x = event.clientX - (bounds.left + bounds.width / 2);
      const y = event.clientY - (bounds.top + bounds.height / 2);

      moveX(x * 0.18);
      moveY(y * 0.3);
      scale(1.035);
      glowScale?.(1.12);
    };

    const handlePointerLeave = () => {
      moveX(0);
      moveY(0);
      scale(1);
      glowScale?.(1);
    };

    button.addEventListener("pointermove", handlePointerMove);
    button.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      button.removeEventListener("pointermove", handlePointerMove);
      button.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <a
      ref={buttonRef}
      href={whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label={`Message KarNYX Labs on WhatsApp at ${phoneLabel}`}
      className={cn(
        "group relative isolate inline-flex h-[3.25rem] items-center justify-center gap-3 overflow-hidden rounded-full border border-[#86efac]/55 bg-gradient-to-r from-[#16a34a] via-[#22c55e] to-[#25d366] px-5 text-sm font-bold text-[#03140a] shadow-[0_0_34px_rgb(34_197_94_/_32%)] transition-shadow duration-300 hover:shadow-[0_0_48px_rgb(34_197_94_/_48%)]",
        variant === "floating" &&
          "fixed bottom-5 right-5 z-50 max-w-[calc(100vw-2rem)]",
        className,
      )}
    >
      <span
        ref={glowRef}
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_25%_30%,rgb(255_255_255_/_0.38),transparent_30%)] opacity-80"
      />
      <span className="pointer-events-none absolute inset-px -z-10 rounded-full bg-gradient-to-r from-white/18 via-transparent to-white/14" />
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/20 text-white shadow-[inset_0_1px_0_rgb(255_255_255_/_0.25)] transition-transform duration-300 group-hover:rotate-6">
        <MessageCircle className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 whitespace-nowrap">
        {label}
        {showNumber ? (
          <span className="ml-1 font-semibold opacity-85">{phoneLabel}</span>
        ) : null}
      </span>
    </a>
  );
}
