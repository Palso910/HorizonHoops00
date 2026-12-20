"use client";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { contrast, hexToRgb, parseChannels } from "@/lib/color";
import { applyAccent, applyPalette, readAccent, savePrefs } from "@/lib/prefs";
import { DEFAULT_PALETTE, isPalette, PALETTES, type Mode, type PaletteId } from "@/lib/themes";
import { cn } from "@/lib/utils";

const MODES: { id: Mode; label: string; Icon: typeof Sun }[] = [
  { id: "light", label: "Jour", Icon: Sun },
  { id: "dark", label: "Nuit", Icon: Moon },
  { id: "system", label: "Système", Icon: Monitor },
];

export function ThemePanel() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [palette, setPalette] = useState<PaletteId>(DEFAULT_PALETTE);
  const [accent, setAccent] = useState<string | null>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    setMounted(true);
    const p = document.documentElement.dataset.palette;
    if (isPalette(p)) setPalette(p);
    setAccent(readAccent()?.hex ?? null);
  }, []);

  const pickMode = (m: Mode) => { setTheme(m); void savePrefs({ mode: m }); };
  const pickPalette = (p: PaletteId) => { setPalette(p); applyPalette(p); void savePrefs({ palette: p }); };

  function pickAccent(hex: string) {
    const rgb = hexToRgb(hex);
    const bg = parseChannels(getComputedStyle(document.documentElement).getPropertyValue("--base"));
    if (!rgb || !bg) return;
    const ratio = contrast(rgb, bg);
    if (ratio < 3) {
      setMsg(`Contraste trop faible sur le fond actuel (${ratio.toFixed(1)}:1, minimum 3:1). Choisis une teinte plus marquée.`);
      return;
    }
    setMsg(`Contraste ${ratio.toFixed(1)}:1 — OK.`);
    setAccent(hex);
    applyAccent(hex);
    void savePrefs({ accent: hex });
  }
  function resetAccent() {
    setAccent(null); setMsg(""); applyAccent(null); void savePrefs({ accent: null });
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow mb-3">Mode</p>
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Mode d'affichage">
          {MODES.map(({ id, label, Icon }) => (
            <button key={id} role="radio" aria-checked={mounted && theme === id} onClick={() => pickMode(id)}
              className={cn("flex h-11 items-center justify-center gap-2 border text-xs uppercase tracking-wider2", mounted && theme === id ? "border-ink bg-ink/10" : "border-line hover:border-ink/50")}>
              <Icon className="h-4 w-4" aria-hidden /> {label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="eyebrow mb-3">Palette</p>
        <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Palette">
          {PALETTES.map((p) => (
            <button key={p.id} role="radio" aria-checked={palette === p.id} onClick={() => pickPalette(p.id)}
              className={cn("flex items-center gap-3 border p-3 text-left", palette === p.id ? "border-ink" : "border-line hover:border-ink/50")}>
              <span className="flex -space-x-1.5" aria-hidden>
                {p.swatch.map((c) => <span key={c} className="h-5 w-5 rounded-full border border-ink/20" style={{ background: c }} />)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold">{p.label}</span>
                <span className="block truncate text-[11px] text-muted">{p.hint}</span>
              </span>
              {palette === p.id && <Check className="h-4 w-4" aria-hidden />}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="eyebrow mb-3">Couleur d&apos;accent</p>
        <div className="flex items-center gap-3">
          <input type="color" aria-label="Couleur d'accent" value={accent ?? "#2D4FE0"} onChange={(e) => pickAccent(e.target.value)} className="h-10 w-14 cursor-pointer border border-line bg-transparent" />
          {accent && <button onClick={resetAccent} className="text-xs underline underline-offset-4">Revenir à la palette</button>}
        </div>
        <p role="status" className="mt-2 min-h-[1rem] text-xs text-muted">{msg}</p>
      </div>
    </div>
  );
}
