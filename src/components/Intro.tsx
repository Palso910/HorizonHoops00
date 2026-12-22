import { Mark } from "@/components/Mark";

/** Préloader d'ouverture. Affiché une fois par session via l'attribut data-intro posé avant le premier paint. */
export function Intro() {
  return (
    <div className="intro" aria-hidden>
      <div className="intro-inner">
        <Mark className="h-12 w-12 md:h-16 md:w-16" />
        <p className="mt-6 font-display text-[16vw] uppercase leading-[0.8] md:text-[8vw]">
          Horizon<span className="text-detail">.</span>
        </p>
        <div className="intro-track mt-8">
          <span className="intro-bar" />
        </div>
        <div className="mt-4 flex w-full max-w-xs items-center justify-between text-[9px] font-semibold uppercase tracking-[0.28em] text-base/50">
          <span>Drop 0</span>
          <span>Chartres · 2026</span>
        </div>
      </div>
    </div>
  );
}
