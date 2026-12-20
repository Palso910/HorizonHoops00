export const PALETTES = [
  { id: "court-night", label: "Court Night", hint: "Noir + or", swatch: ["#0A0A0A", "#C9A24B", "#2D4FE0"] },
  { id: "chrome", label: "Chrome", hint: "Argent + noir", swatch: ["#0B0C0E", "#C0C5CE", "#8E95A1"] },
  { id: "royal", label: "Royal", hint: "Bleu roi + blanc", swatch: ["#060B1F", "#4767FF", "#FFFFFF"] },
  { id: "gold-rush", label: "Gold Rush", hint: "Or + noir", swatch: ["#0A0A0A", "#C9A24B", "#E3C16F"] },
  { id: "clean", label: "Clean", hint: "Blanc + argent", swatch: ["#FFFFFF", "#B9BEC7", "#111214"] },
  { id: "sunset", label: "Sunset", hint: "Touches orange", swatch: ["#0D0907", "#FF5A1F", "#FF8A57"] },
] as const;

export type PaletteId = (typeof PALETTES)[number]["id"];
export type Mode = "light" | "dark" | "system";
export const DEFAULT_PALETTE: PaletteId = "court-night";

export const isPalette = (v: unknown): v is PaletteId => PALETTES.some((p) => p.id === v);
export const isMode = (v: unknown): v is Mode => v === "light" || v === "dark" || v === "system";
