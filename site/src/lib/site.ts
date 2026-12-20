export const SITE = {
  name: "Horizon Hoops",
  tagline: "Beyond the Court",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Streetwear premium indépendant né à Paris. Inspiré du basket : ambition, progression, dépassement de soi.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@exemple.fr",
  instagram: "https://instagram.com/horizonhoops",
  tiktok: "https://tiktok.com/@horizonhoops",
} as const;

/** Livraison : à ajuster après avoir vérifié le coût réel Printful (voir guide prix). */
export const SHIPPING = {
  standardCents: 490,
  freeFromCents: 9000,
  countries: ["FR", "BE", "LU", "DE", "ES", "IT", "NL", "PT", "IE", "AT"],
} as const;

/** À compléter AVANT la mise en ligne (pages légales). */
export const LEGAL = {
  owner: "[NOM PRÉNOM]",
  status: "Entrepreneur individuel (micro-entreprise)",
  siret: "[SIRET À COMPLÉTER]",
  address: "[ADRESSE À COMPLÉTER]",
  publicationDirector: "[NOM PRÉNOM]",
  vatMention: "TVA non applicable, art. 293 B du CGI",
  host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
  mediator: "[MÉDIATEUR DE LA CONSOMMATION À DÉSIGNER]",
  updatedAt: "20 décembre 2026",
} as const;
