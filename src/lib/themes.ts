export const PALETTES = [
  { id: "court", label: "Court", hint: "Os + terre cuite", swatch: ["#EFEAE0", "#0C0C0A", "#D6441E"] },
  { id: "royal", label: "Royal", hint: "Bleu terrain + blanc", swatch: ["#F5F5F0", "#1C36A8", "#0A1030"] },
  { id: "chrome", label: "Chrome", hint: "Acier + graphite", swatch: ["#E8EAED", "#14161A", "#606774"] },
  { id: "gold", label: "Gold", hint: "Or + noir", swatch: ["#F7F2E4", "#0A0A0A", "#C9A24B"] },
  { id: "chalk", label: "Chalk", hint: "Blanc craie + noir", swatch: ["#FFFFFF", "#111214", "#D6441E"] },
] as const;

export type PaletteId = (typeof PALETTES)[number]["id"];
export type Mode = "light" | "dark" | "system";
export const DEFAULT_PALETTE: PaletteId = "court";

export const isPalette = (v: unknown): v is PaletteId => PALETTES.some((p) => p.id === v);
export const isMode = (v: unknown): v is Mode => v === "light" || v === "dark" || v === "system";
