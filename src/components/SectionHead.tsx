import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHead({
  index,
  title,
  href,
  label = "Tout voir",
  className,
  invert = false,
}: {
  index: string;
  title: ReactNode;
  href?: string;
  label?: string;
  className?: string;
  invert?: boolean;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-4 border-t pt-4", invert ? "border-base/25" : "border-ink/20", className)}>
      <div className="flex items-baseline gap-4">
        <span className={cn("num", invert ? "text-base/60" : "text-muted")}>{index}</span>
        <h2 className="text-2xl leading-none md:text-4xl">{title}</h2>
      </div>
      {href && (
        <Link href={href} className={cn("link-line", invert ? "text-base" : "text-ink")}>
          {label} <span aria-hidden>→</span>
        </Link>
      )}
    </div>
  );
}
