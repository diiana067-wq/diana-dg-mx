import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sage-strong">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold leading-tight text-primary md:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  );
}

export function Section({ id, children, tone = "ivory" }: { id: string; children: ReactNode; tone?: "ivory" | "white" | "navy" }) {
  const toneClass = tone === "white" ? "bg-secondary" : tone === "navy" ? "bg-primary text-primary-foreground" : "bg-background";
  return (
    <section id={id} className={`${toneClass} px-6 py-24 md:py-32`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}
