import { cn } from "@/lib/utils";

const DEFAULT = ["Rise Above", "Beyond the Court", "Court to Street", "Carry the Game", "Built for what's next", "Chartres · Vol. 01"];

export function Marquee({
  items = DEFAULT,
  className,
  reverse = false,
  speed = "normal",
  separator = "✳",
}: {
  items?: string[];
  className?: string;
  reverse?: boolean;
  speed?: "slow" | "normal" | "fast";
  separator?: string;
}) {
  const row = (
    <div className="flex shrink-0 items-center gap-8 pr-8" aria-hidden>
      {items.map((w) => (
        <span key={w} className="flex items-center gap-8 font-display text-2xl uppercase tracking-wide md:text-3xl">
          {w}
          <span className="text-detail">{separator}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={cn("overflow-hidden border-y border-line py-4", className)} role="presentation">
      <div className={cn("marquee-track flex w-max", reverse && "reverse", speed === "slow" && "slow", speed === "fast" && "fast")}>
        {row}
        {row}
      </div>
    </div>
  );
}
