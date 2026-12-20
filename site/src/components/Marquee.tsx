const WORDS = ["Rise Above", "Beyond the Court", "Court to Street", "Carry the Game", "Built for what's next", "Paris · Vol. 01"];

export function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10" aria-hidden>
      {WORDS.map((w) => (
        <span key={w} className="flex items-center gap-10 font-display text-2xl uppercase tracking-wide md:text-3xl">
          {w}
          <span className="h-2 w-2 rounded-full bg-orange" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden border-y border-line py-5" role="presentation">
      <div className="marquee-track flex w-max">{row}{row}</div>
    </div>
  );
}
