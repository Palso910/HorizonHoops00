import Image from "next/image";
import Link from "next/link";
import { Mark } from "@/components/Mark";
import { SectionHead } from "@/components/SectionHead";

const SHOTS = [
  { src: "/editorial/atelier-rack.jpg", alt: "Portants de vêtements dans un atelier", label: "Le vestiaire", tall: true },
  { src: "/editorial/atelier-sewing.jpg", alt: "Piquage d'une pièce à la machine", label: "La piqûre" },
  { src: "/editorial/atelier-printing.jpg", alt: "Impression d'un motif sur un textile", label: "L'impression" },
  { src: "/editorial/atelier-color.jpg", alt: "Rayon de vêtements colorés", label: "La couleur" },
  { src: "/editorial/atelier-fabric.jpg", alt: "Détail de matières et de mailles", label: "La matière" },
  { src: "/editorial/atelier-shelves.jpg", alt: "Étagères de pièces pliées", label: "Le stock" },
];

function Stamp({ label }: { label: string }) {
  return (
    <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-2 bg-base/90 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink backdrop-blur">
      <Mark className="h-3 w-3" /> Horizon Hoops <span className="text-muted">/ {label}</span>
    </span>
  );
}

export function Lookbook({ variant = "home" }: { variant?: "home" | "full" }) {
  const shots = variant === "home" ? SHOTS.slice(0, 4) : SHOTS;
  return (
    <section className="wrap py-16 md:py-24" id="atelier">
      <SectionHead index={variant === "home" ? "04" : "04"} title="L'atelier" href={variant === "home" ? "/about" : undefined} label="Notre histoire" />
      <div className="mt-8 grid gap-3 md:grid-cols-12">
        <figure className="relative aspect-[4/5] overflow-hidden bg-card md:col-span-7">
          <Stamp label={shots[0].label} />
          <Image src={shots[0].src} alt={shots[0].alt} fill sizes="(min-width:768px) 58vw, 100vw" className="object-cover" />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/80 to-transparent p-4 text-base">
            <span className="serif text-2xl leading-none">Le vestiaire, la nuit.</span>
            <span className="text-[9px] uppercase tracking-[0.2em]">Chartres · FR</span>
          </figcaption>
        </figure>

        <div className="grid grid-cols-2 gap-3 md:col-span-5 md:grid-cols-1">
          {shots.slice(1, 3).map((s) => (
            <figure key={s.src} className="relative aspect-square overflow-hidden bg-card md:aspect-[4/3]">
              <Stamp label={s.label} />
              <Image src={s.src} alt={s.alt} fill sizes="(min-width:768px) 40vw, 50vw" className="object-cover transition-transform duration-700 hover:scale-105" />
            </figure>
          ))}
          <div className="col-span-2 flex flex-col justify-between border border-ink/20 p-5 md:col-span-1 md:p-6">
            <p className="serif text-3xl leading-[0.95] md:text-4xl">Dessiné à Chartres.<br />Imprimé à la demande.</p>
            <div className="mt-6 flex items-end justify-between gap-4">
              <p className="max-w-[26ch] text-xs leading-relaxed text-muted">Chaque pièce part d&apos;un dessin, puis rejoint un atelier partenaire en Europe.</p>
              <Link href="/about" className="link-line shrink-0">L&apos;histoire <span aria-hidden>→</span></Link>
            </div>
          </div>
        </div>

        {variant === "full" && (
          <div className="mt-3 grid grid-cols-2 gap-3 md:col-span-12 md:grid-cols-4">
            {shots.slice(3).map((s) => (
              <figure key={s.src} className="relative aspect-square overflow-hidden bg-card">
                <Stamp label={s.label} />
                <Image src={s.src} alt={s.alt} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
              </figure>
            ))}
            <figure className="relative col-span-2 aspect-[2/1] overflow-hidden bg-card md:col-span-2">
              <Stamp label="Le terrain" />
              <Image src="/editorial/court-blueprint.jpg" alt="Plan technique d'un terrain de basket" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
            </figure>
          </div>
        )}
      </div>
    </section>
  );
}
