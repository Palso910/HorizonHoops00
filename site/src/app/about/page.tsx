import type { Metadata } from "next";
import { FadeIn, RevealText } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "À propos",
  description: "Horizon Hoops : marque de streetwear indépendante née à Paris, inspirée de la culture basket.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  { t: "Progression", d: "On ne naît pas bon. On le devient, une répétition après l'autre." },
  { t: "Sobriété", d: "Un repère discret, un seul emplacement. Le vêtement parle avant la marque." },
  { t: "Indépendance", d: "Pas d'investisseurs, pas de recette. Une marque faite à la main, à Paris." },
];

export default function About() {
  return (
    <div className="wrap py-12 md:py-20">
      <p className="eyebrow">À propos</p>
      <h1 className="mt-3 text-6xl leading-[0.9] md:text-9xl"><RevealText text="Au-delà du terrain." /></h1>
      <div className="mt-14 grid gap-12 md:grid-cols-[1fr_1.2fr]">
        <p className="font-script text-4xl text-detail">Rise above.</p>
        <FadeIn className="space-y-5 text-[15px] leading-relaxed">
          <p>Horizon Hoops est une marque de streetwear indépendante, née à Paris et inspirée de la culture basket. Pas du merch : une maison de mode urbaine qui traduit ce que le terrain enseigne — l&apos;ambition, la progression, le dépassement de soi.</p>
          <p>Le nom dit tout. L&apos;horizon, c&apos;est la ligne qu&apos;on cherche à franchir. Les hoops, c&apos;est le chemin pour y arriver. Le symbole reprend les deux : un cercle, un arc, une ligne d&apos;horizon et un point orange, le tir qui s&apos;arme.</p>
          <p>Le Drop 0, « Rise Above — Vol. 1 », réunit un t-shirt, un hoodie zippé et un sac. Chaque pièce est imprimée à la demande, après ta commande : on ne fabrique que ce qui est acheté.</p>
        </FadeIn>
      </div>
      <ul className="mt-20 grid gap-px bg-line md:grid-cols-3">
        {VALUES.map((v) => (
          <li key={v.t} className="bg-base py-8 md:px-8 md:first:pl-0">
            <h2 className="text-3xl">{v.t}</h2>
            <p className="mt-3 text-sm text-muted">{v.d}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
