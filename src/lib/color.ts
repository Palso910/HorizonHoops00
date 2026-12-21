export function hexToRgb(hex: string): [number, number, number] | null {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function luminance([r, g, b]: [number, number, number]): number {
  const f = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

export function contrast(a: [number, number, number], b: [number, number, number]): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Noir ou blanc, selon le meilleur contraste avec la couleur (toujours >= 4,5:1). */
export function bestForeground(rgb: [number, number, number]): "#FFFFFF" | "#0A0A0A" {
  return contrast(rgb, [255, 255, 255]) >= contrast(rgb, [10, 10, 10]) ? "#FFFFFF" : "#0A0A0A";
}

export const channels = (rgb: [number, number, number]) => rgb.join(" ");

/** Lit "10 10 10" (variable CSS) -> [10,10,10] */
export function parseChannels(v: string): [number, number, number] | null {
  const p = v.trim().split(/\s+/).map(Number);
  return p.length === 3 && p.every((x) => Number.isFinite(x)) ? [p[0], p[1], p[2]] : null;
}
