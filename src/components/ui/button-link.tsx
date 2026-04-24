import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-primary text-white shadow-[0_0_32px_rgb(59_130_246_/_25%)] hover:bg-white hover:text-background",
  secondary:
    "border border-white/15 bg-white/5 text-white hover:border-primary/60 hover:bg-primary/10",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  showIcon?: boolean;
  variant?: keyof typeof variants;
};

export function ButtonLink({
  href,
  children,
  className,
  showIcon = true,
  variant = "primary",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors",
        variants[variant],
        className,
      )}
    >
      <span className="inline-flex items-center gap-2">{children}</span>
      {showIcon ? <ArrowRight className="size-4" aria-hidden="true" /> : null}
    </Link>
  );
}
