import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import branding from "@/assets/portfolio_branding.jpg.asset.json";
import social from "@/assets/portfolio_social.jpg.asset.json";
import brochure from "@/assets/portfolio_brochure.jpg.asset.json";
import poster from "@/assets/portfolio_poster.jpg.asset.json";
import presentation from "@/assets/portfolio_presentation.jpg.asset.json";

const CATEGORIES = ["Todos", "Identidad visual", "Digital", "Impreso"] as const;
type Category = (typeof CATEGORIES)[number];

const projects: { title: string; category: Exclude<Category, "Todos">; text: string; src: string }[] = [
  { title: "Identidad para estudio boutique", category: "Identidad visual", text: "Logotipo, tarjetas de presentación y papelería con una estética sobria y cálida.", src: branding.url },
  { title: "Feed para redes sociales", category: "Digital", text: "Sistema de plantillas para Instagram con una paleta coherente y fácil de mantener.", src: social.url },
  { title: "Folleto informativo", category: "Impreso", text: "Tríptico y volante con jerarquía tipográfica clara, listos para imprenta.", src: brochure.url },
  { title: "Cartel editorial", category: "Impreso", text: "Composición abstracta para un evento cultural, pensada para gran formato.", src: poster.url },
  { title: "Presentación corporativa", category: "Digital", text: "Diseño de diapositivas para comunicar una propuesta con claridad y estilo.", src: presentation.url },
];

export function PortfolioGallery() {
  const [filter, setFilter] = useState<Category>("Todos");
  const [open, setOpen] = useState<(typeof projects)[number] | null>(null);
  const visible = filter === "Todos" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filtrar proyectos">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${filter === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-secondary text-foreground hover:border-sand"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <button key={p.title} type="button" onClick={() => setOpen(p)} className="group overflow-hidden rounded-lg border bg-card text-left" aria-label={`Ver ${p.title}`}>
            <div className="aspect-[4/3] overflow-hidden bg-blush">
              <img src={p.src} alt={p.title} loading="lazy" decoding="async" width={800} height={600} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-strong">{p.category}</span>
              <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
            </div>
          </button>
        ))}
      </div>
      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-3xl overflow-hidden p-0">
          {open && (
            <>
              <img src={open.src} alt={open.title} className="max-h-[70vh] w-full bg-blush object-contain" />
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-strong">{open.category}</span>
                <DialogTitle className="mt-2 font-heading text-2xl text-primary">{open.title}</DialogTitle>
                <DialogDescription className="mt-2">{open.text}</DialogDescription>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
