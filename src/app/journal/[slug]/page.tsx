import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, getArticle } from "@/lib/journal";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getArticle(params.slug);
  if (!a) return {};
  return { title: a.title, description: a.excerpt, alternates: { canonical: `/journal/${a.slug}` } };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) notFound();
  const others = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 2);

  return (
    <article>
      <header className="border-b border-line">
        <div className="wrap py-10 md:py-16">
          <nav className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted" aria-label="Fil d'Ariane">
            <Link href="/journal" className="hover:text-ink">Journal</Link><span aria-hidden>/</span><span className="text-ink">{a.category}</span>
          </nav>
          <h1 className="mt-8 max-w-5xl text-5xl leading-[0.88] md:text-8xl">{a.title}</h1>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink/20 pt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
            <span>{a.date}</span><span>{a.read} de lecture</span><span>Par Horizon Hoops</span><span className="text-detail">Chartres · FR</span>
          </div>
        </div>
      </header>

      <div className="wrap grid gap-12 py-12 md:grid-cols-[0.7fr_1.3fr] md:py-20">
        <p className="serif text-3xl leading-[1.02] text-detail md:sticky md:top-32 md:self-start md:text-4xl">{a.excerpt}</p>
        <div className="prose-hh max-w-none">
          {a.body.map((b, i) => (
            <section key={i}>
              {b.h && <h2>{b.h}</h2>}
              <p>{b.p}</p>
            </section>
          ))}
          <div className="mt-12 border-t border-line pt-6">
            <Link href="/journal" className="link-line">Tous les articles <span aria-hidden>→</span></Link>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap grid gap-px bg-line md:grid-cols-2">
          {others.map((o) => (
            <Link key={o.slug} href={`/journal/${o.slug}`} className="group bg-base p-6 transition-colors hover:bg-card md:p-8">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">{o.category}</span>
              <p className="mt-4 text-3xl leading-[0.95] group-hover:text-detail md:text-4xl">{o.title}</p>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
