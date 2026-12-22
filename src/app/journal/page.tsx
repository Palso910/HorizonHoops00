import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal",
  description: "Terrain, atelier, culture basket : les notes de la maison Horizon Hoops.",
  alternates: { canonical: "/journal" },
};

export default function Journal() {
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-10 md:py-16">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
            <span>Journal</span><span>Notes de la maison</span><span>Chartres · FR</span>
          </div>
          <h1 className="mt-8 text-[24vw] leading-[0.75] md:text-[13vw]">Journal</h1>
          <p className="serif mt-4 max-w-xl text-2xl leading-tight text-muted md:text-3xl">Terrain, atelier, culture. Ce qu&apos;on regarde et ce qu&apos;on en fait.</p>
        </div>
      </section>

      <div className="wrap py-12 md:py-20">
        <ul className="grid gap-px bg-line md:grid-cols-3">
          {ARTICLES.map((a, i) => (
            <li key={a.slug} className="bg-base">
              <Link href={`/journal/${a.slug}`} className="group flex h-full flex-col justify-between gap-10 p-6 transition-colors hover:bg-card md:p-8">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                    <span className="text-detail">{a.category}</span><span>0{i + 1}</span>
                  </div>
                  <h2 className="mt-6 text-3xl leading-[0.95] md:text-4xl">{a.title}</h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{a.excerpt}</p>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-4 text-[10px] uppercase tracking-[0.2em] text-muted">
                  <span>{new Date(a.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" })} · {a.read}</span>
                  <span className="transition-transform group-hover:translate-x-1">Lire →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
