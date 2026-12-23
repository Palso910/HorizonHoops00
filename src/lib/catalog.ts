export type Size = "S" | "M" | "L" | "XL" | "UNI";

export interface Color {
  id: "blk" | "wht" | "gry";
  label: string;
  hex: string;
  images: string[];
}

export interface Product {
  slug: string;
  code: string;
  name: string;
  tagline: string;
  category: "hauts" | "sacs";
  priceCents: number;
  description: string;
  colors: Color[];
  sizes: Size[];
  details: string[];
  material: string;
  care: string[];
  sizeGuide?: { unit: string; head: string[]; rows: string[][] };
  sizeNote?: string;
}

const img = (n: string) => `/products/${n}.webp`;

export const PRODUCTS: Product[] = [
  {
    slug: "rise-above-tee",
    code: "TEE",
    name: "T-shirt Rise Above",
    tagline: "Built for the hours nobody sees.",
    category: "hauts",
    priceCents: 3200,
    description:
      "Le t-shirt du Drop 0. Petit repère sur la poitrine, grand tracé de terrain dans le dos. Coupe unisexe, cotonneux et léger, fait pour les heures que personne ne voit.",
    colors: [
      { id: "blk", label: "Noir chiné", hex: "#1A1A1A", images: [img("tee-black-1"), img("tee-black-2"), img("tee-black-3")] },
      { id: "wht", label: "Blanc", hex: "#F5F5F0", images: [img("tee-white-1"), img("tee-white-2"), img("tee-white-3"), img("tee-white-4")] },
    ],
    sizes: ["S", "M", "L", "XL"],
    details: ["Impression poitrine gauche + dos", "Coupe unisexe, légèrement ajustée", "Imprimé à la demande en Europe"],
    material: "Blanc : 100 % coton peigné et filé en anneau. Noir chiné : mélange coton/polyester. Toucher doux, tombé léger.",
    care: ["Lavage à 30 °C, du côté de l'impression à l'envers", "Pas de sèche-linge, pas de javel", "Repassage à l'envers, sans toucher le motif"],
    sizeGuide: {
      unit: "cm",
      head: ["Taille", "Largeur", "Longueur"],
      rows: [["S", "46", "71"], ["M", "51", "74"], ["L", "56", "76"], ["XL", "61", "79"]],
    },
  },
  {
    slug: "beyond-the-court-hoodie",
    code: "HOD",
    name: "Hoodie zippé Beyond the Court",
    tagline: "Court to street. Built for what's next.",
    category: "hauts",
    priceCents: 6900,
    description:
      "Le hoodie zippé de la collection. Un repère discret sur la poitrine, le tracé du terrain en grand dans le dos. Molleton épais, capuche doublée, zip intégral.",
    colors: [
      { id: "blk", label: "Noir", hex: "#0A0A0A", images: [img("hoodie-black-1"), img("hoodie-black-2"), img("hoodie-black-3")] },
      { id: "gry", label: "Gris chiné", hex: "#C9CACB", images: [img("hoodie-grey-1"), img("hoodie-grey-2"), img("hoodie-grey-3"), img("hoodie-grey-4")] },
    ],
    sizes: ["S", "M", "L", "XL"],
    details: ["Zip intégral, poches kangourou", "Impression poitrine + grand motif dos", "Imprimé à la demande"],
    material: "Molleton épais coton/polyester, intérieur doux, capuche doublée.",
    care: ["Lavage à 30 °C, à l'envers", "Pas de sèche-linge", "Ne pas repasser le motif"],
    sizeNote: "Coupe unisexe standard : prends ta taille habituelle. Entre deux tailles, prends la plus grande pour un rendu oversize.",
  },
  {
    slug: "carry-the-game-tote",
    code: "BAG",
    name: "Sac Carry the Game",
    tagline: "HH / Chartres / 01",
    category: "sacs",
    priceCents: 2000,
    description:
      "Le sac à cordon du Drop 0, imprimé sur toute la surface : lignes de terrain, cercle central, repère HH. Pour les affaires de la salle, de la rue, du terrain.",
    colors: [
      { id: "blk", label: "Noir", hex: "#0A0A0A", images: [img("tote-black-1")] },
      { id: "wht", label: "Blanc cassé", hex: "#F5F5F0", images: [img("tote-white-1")] },
    ],
    sizes: ["UNI"],
    details: ["Impression intégrale", "Cordons renforcés", "Taille unique, environ 38 × 43 cm"],
    material: "Polyester résistant, cordons de serrage.",
    care: ["Lavage à 30 °C", "Pas de sèche-linge", "Séchage à l'air libre"],
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const variantSku = (p: Product, c: Color, s: Size) => `HH-${p.code}-${c.id.toUpperCase()}-${s}`;

export interface Variant {
  sku: string;
  product: Product;
  color: Color;
  size: Size;
}

export function allVariants(): Variant[] {
  return PRODUCTS.flatMap((product) =>
    product.colors.flatMap((color) => product.sizes.map((size) => ({ sku: variantSku(product, color, size), product, color, size })))
  );
}

export const getVariant = (sku: string) => allVariants().find((v) => v.sku === sku);

/**
 * IDs de variantes Printful (boutique 19219430).
 * Filet de sécurité : la table Supabase `variants` reste la source de vérité,
 * mais une commande peut être honorée même si elle n'est pas encore renseignée.
 */
export const PRINTFUL_SYNC_IDS: Record<string, number> = {
  "HH-TEE-BLK-S": 5736645917, "HH-TEE-BLK-M": 5736645918, "HH-TEE-BLK-L": 5736645919, "HH-TEE-BLK-XL": 5736645920,
  "HH-TEE-WHT-S": 5736650374, "HH-TEE-WHT-M": 5736650375, "HH-TEE-WHT-L": 5736650376, "HH-TEE-WHT-XL": 5736650377,
  "HH-HOD-BLK-S": 5736642235, "HH-HOD-BLK-M": 5736642237, "HH-HOD-BLK-L": 5736642238, "HH-HOD-BLK-XL": 5736642240,
  "HH-HOD-GRY-S": 5736641901, "HH-HOD-GRY-M": 5736641902, "HH-HOD-GRY-L": 5736641903, "HH-HOD-GRY-XL": 5736641904,
  "HH-BAG-BLK-UNI": 5736632562, "HH-BAG-WHT-UNI": 5736637157,
};
