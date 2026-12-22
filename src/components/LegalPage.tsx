import type { ReactNode } from "react";
import { LEGAL } from "@/lib/site";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="wrap py-12 md:py-20">
      <p className="eyebrow">Légal · mis à jour le {LEGAL.updatedAt}</p>
      <h1 className="mt-3 mb-10 text-5xl md:text-7xl">{title}</h1>
      <div className="prose-hh">{children}</div>
    </div>
  );
}
