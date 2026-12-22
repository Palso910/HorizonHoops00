export type TexturePackId = "noir-minuit" | "beton-brut" | "court-night" | "horizon-94" | "beyond";

export interface TexturePack {
  id: TexturePackId;
  name: string;
  hint: string;
  unlock: string;
  swatch: string[];
}

export const TEXTURE_PACKS: TexturePack[] = [
  { id: "noir-minuit", name: "Noir Minuit", hint: "Grain de film, fond profond", unlock: "Par défaut", swatch: ["#0A0A08", "#EFEAE0", "#D6441E"] },
  { id: "beton-brut", name: "Béton Brut", hint: "Béton parisien, lignes de terrain", unlock: "Achat du T-shirt", swatch: ["#2A2723", "#8C8579", "#D6441E"] },
  { id: "court-night", name: "Court Night", hint: "Terrain éclairé, halos orange", unlock: "Achat du Hoodie", swatch: ["#0A0A08", "#D6441E", "#FF8A57"] },
  { id: "horizon-94", name: "Horizon 94", hint: "Grille technique, horizon net", unlock: "Achat du Sac", swatch: ["#141414", "#EFEAE0", "#D6441E"] },
  { id: "beyond", name: "Beyond", hint: "Édition ultra-rare, jamais rééditée", unlock: "Drop 0 complet", swatch: ["#0A0A08", "#EFEAE0", "#C9A24B"] },
];

export interface Badge {
  id: string;
  name: string;
  tier: string;
  min: number;
  desc: string;
}

export const BADGES: Badge[] = [
  { id: "rookie", name: "Rookie", tier: "Bronze", min: 0, desc: "Le premier pas. Bienvenue dans le club." },
  { id: "starter", name: "Starter", tier: "Argent", min: 1, desc: "1 commande. Accès aux drops 24 h avant." },
  { id: "all-star", name: "All-Star", tier: "Or", min: 3, desc: "3 commandes. Texture exclusive + 10 % de réduction." },
  { id: "mvp", name: "MVP", tier: "Platine", min: 5, desc: "5 commandes. Accès 48 h avant + design personnalisé." },
  { id: "legend", name: "Horizon Legend", tier: "Mythique", min: 10, desc: "Invité par la marque. Pièce unique offerte." },
];

export function badgeForOrders(count: number): Badge {
  let current = BADGES[0];
  for (const b of BADGES) if (count >= b.min) current = b;
  return current;
}

export function nextBadge(count: number): Badge | null {
  return BADGES.find((b) => b.min > count) ?? null;
}

/** Packs débloqués à partir des slugs produits achetés. */
export function packsForPurchases(slugs: string[]): TexturePackId[] {
  const set = new Set<TexturePackId>(["noir-minuit"]);
  if (slugs.includes("rise-above-tee")) set.add("beton-brut");
  if (slugs.includes("beyond-the-court-hoodie")) set.add("court-night");
  if (slugs.includes("carry-the-game-tote")) set.add("horizon-94");
  if (["rise-above-tee", "beyond-the-court-hoodie", "carry-the-game-tote"].every((s) => slugs.includes(s))) set.add("beyond");
  return [...set];
}

export function applyTexture(id: TexturePackId) {
  document.documentElement.dataset.texture = id;
  try { localStorage.setItem("hh-texture", id); } catch {}
}

export type CursorId = "neon" | "chrome" | "pixel";

export const CURSORS: { id: CursorId; name: string; unlock: string; requires: TexturePackId | null; file: string }[] = [
  { id: "neon", name: "Neon Court", unlock: "Par défaut", requires: null, file: "/cursors/neon.svg" },
  { id: "chrome", name: "Chrome Hoop", unlock: "Achat du T-shirt", requires: "beton-brut", file: "/cursors/chrome.svg" },
  { id: "pixel", name: "Pixel Bench", unlock: "Achat du Sac", requires: "horizon-94", file: "/cursors/pixel.svg" },
];

export function applyCursor(id: CursorId) {
  document.documentElement.dataset.cursor = id;
  try { localStorage.setItem("hh-cursor", id); } catch {}
}
