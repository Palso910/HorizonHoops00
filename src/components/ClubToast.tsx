"use client";
import { X } from "lucide-react";
import { useEffect } from "react";
import { Mark } from "@/components/Mark";
import { useClub } from "@/lib/club-store";

/** Notification de déblocage. S'affiche quand une action débloque un badge. */
export function ClubToast() {
  const pending = useClub((s) => s.pending);
  const clear = useClub((s) => s.clearPending);

  useEffect(() => {
    if (!pending) return;
    const t = window.setTimeout(clear, 6000);
    return () => window.clearTimeout(t);
  }, [pending, clear]);

  if (!pending) return null;

  return (
    <div role="status" aria-live="polite" className="fixed bottom-4 right-4 z-[120] w-[calc(100%-2rem)] max-w-sm border border-ink/20 bg-base p-4 text-ink shadow-2xl">
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-3">
          <Mark className="h-8 w-8 shrink-0" />
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-detail">Débloqué · {pending.kind}</p>
            <p className="mt-1 font-display text-2xl uppercase leading-none">{pending.name}</p>
            <p className="mt-2 text-xs leading-relaxed text-muted">{pending.desc}</p>
          </div>
        </div>
        <button onClick={clear} aria-label="Fermer la notification" className="shrink-0 p-1 hover:bg-ink/5">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
