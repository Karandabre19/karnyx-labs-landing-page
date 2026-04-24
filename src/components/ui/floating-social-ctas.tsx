"use client";

import { gsap } from "gsap";
import { useEffect, useRef, type ComponentType, type SVGProps } from "react";
import { cn } from "@/lib/utils";

type BrandIcon = ComponentType<SVGProps<SVGSVGElement>>;

const socialActions: Array<{
  href: string;
  label: string;
  icon: BrandIcon;
  className: string;
  glowClassName: string;
}> = [
  {
    href: "https://wa.me/919096839022",
    label: "Message KarNYX Labs on WhatsApp at +91-9096839022",
    icon: WhatsAppBrandIcon,
    className:
      "border-[#86efac]/55 bg-[#25d366] text-white shadow-[0_0_32px_rgb(37_211_102_/_34%)] hover:shadow-[0_0_44px_rgb(37_211_102_/_48%)]",
    glowClassName: "bg-[#25d366]/24",
  },
  {
    href: "https://www.instagram.com/karnyxsolution/",
    label: "Open KarNYX Solution on Instagram",
    icon: InstagramBrandIcon,
    className:
      "border-[#f9a8d4]/45 bg-[linear-gradient(135deg,#f97316,#ec4899,#8b5cf6)] text-white shadow-[0_0_32px_rgb(236_72_153_/_26%)] hover:shadow-[0_0_44px_rgb(236_72_153_/_42%)]",
    glowClassName: "bg-[#ec4899]/20",
  },
];

function WhatsAppBrandIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <path
        fill="currentColor"
        d="M16.02 3.2C8.99 3.2 3.28 8.88 3.28 15.88c0 2.24.59 4.42 1.7 6.34L3.2 28.8l6.73-1.76a12.75 12.75 0 0 0 6.09 1.55c7.03 0 12.74-5.68 12.74-12.7S23.05 3.2 16.02 3.2Zm0 23.2a10.54 10.54 0 0 1-5.36-1.46l-.38-.23-3.99 1.04 1.07-3.87-.25-.4a10.43 10.43 0 0 1-1.61-5.6c0-5.79 4.72-10.5 10.52-10.5s10.52 4.71 10.52 10.5-4.72 10.52-10.52 10.52Zm5.77-7.86c-.32-.16-1.87-.92-2.16-1.03-.29-.1-.5-.16-.72.16-.21.32-.82 1.03-1.01 1.24-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.76-2.2-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.72-.98-2.36-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.65s1.15 3.08 1.31 3.29c.16.21 2.26 3.44 5.47 4.82.76.33 1.36.52 1.83.67.77.24 1.47.21 2.02.13.62-.09 1.87-.76 2.13-1.5.26-.74.26-1.37.18-1.5-.08-.13-.29-.21-.61-.37Z"
      />
    </svg>
  );
}

function InstagramBrandIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M10.4 4.5h11.2c3.25 0 5.9 2.65 5.9 5.9v11.2c0 3.25-2.65 5.9-5.9 5.9H10.4c-3.25 0-5.9-2.65-5.9-5.9V10.4c0-3.25 2.65-5.9 5.9-5.9Zm0 2.2c-2.04 0-3.7 1.66-3.7 3.7v11.2c0 2.04 1.66 3.7 3.7 3.7h11.2c2.04 0 3.7-1.66 3.7-3.7V10.4c0-2.04-1.66-3.7-3.7-3.7H10.4ZM16 11.95a4.05 4.05 0 1 0 0 8.1 4.05 4.05 0 0 0 0-8.1Zm-6.25 4.05a6.25 6.25 0 1 1 12.5 0 6.25 6.25 0 0 1-12.5 0Zm13.05-4.9a1.45 1.45 0 1 0 0-2.9 1.45 1.45 0 0 0 0 2.9Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function MagneticIconLink({
  href,
  label,
  icon: Icon,
  className,
  glowClassName,
}: (typeof socialActions)[number]) {
  const buttonRef = useRef<HTMLAnchorElement | null>(null);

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

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = button.getBoundingClientRect();
      const x = event.clientX - (bounds.left + bounds.width / 2);
      const y = event.clientY - (bounds.top + bounds.height / 2);

      moveX(x * 0.18);
      moveY(y * 0.28);
      scale(1.08);
    };

    const handlePointerLeave = () => {
      moveX(0);
      moveY(0);
      scale(1);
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
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className={cn(
        "group relative isolate grid size-[3.35rem] place-items-center overflow-hidden rounded-full border transition-shadow duration-300",
        className,
      )}
    >
      <span
        className={cn(
          "pointer-events-none absolute -inset-3 -z-10 rounded-full blur-xl transition-transform duration-300 group-hover:scale-125",
          glowClassName,
        )}
      />
      <span className="pointer-events-none absolute inset-px -z-10 rounded-full bg-[radial-gradient(circle_at_28%_24%,rgb(255_255_255_/_0.36),transparent_34%)]" />
      <span className="grid size-10 place-items-center rounded-full bg-black/10 ring-1 ring-white/18 backdrop-blur-sm">
        <Icon className="size-6 drop-shadow-[0_1px_4px_rgb(0_0_0_/_22%)]" aria-hidden="true" />
      </span>
    </a>
  );
}

export function FloatingSocialCtas() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {socialActions.map((action) => (
        <MagneticIconLink key={action.href} {...action} />
      ))}
    </div>
  );
}
