import { createFileRoute } from "@tanstack/react-router";
import { Monitor, Printer, Lightbulb, ShieldCheck, Sparkles, UserRound, Layers, CalendarDays, Mail, Linkedin, Instagram, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/landing/Section";
import { PortfolioGallery } from "@/components/landing/PortfolioGallery";
import { ConsultationForm } from "@/components/landing/ConsultationForm";
import dianaPhoto from "@/assets/diana_garcia_serrano.png.asset.json";
import logoMain from "@/assets/logo_dg.png.asset.json";
import logoLight from "@/assets/logo_dg_light.png.asset.json";

const TITLE = "Diana · Diseño gráfico y consultoría";
const DESC = "Diseño estratégico para comunicar tus ideas con claridad y confianza. Diseño digital, impreso y consultoría con perspectiva de seguridad digital.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "diiana067@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/dianagarciaserrano";
const INSTAGRAM = "https://www.instagram.com/";
const CALENDAR_URL = "https://calendar.google.com/calendar/u/0?cid=MzA4Y2NmZjQ0NmFhN2ZhODM4MDY3ZGM1ZjJhZGNlMmUwMDMxNWNhZWI4MTA5OGFhZjM2NmU2ZjI4ZDlhODQ1M0Bncm91cC5jYWxlbmRhci5nb29nbGUuY29t";

const nav = [
  ["Sobre mí", "#sobre-mi"],
  ["Servicios", "#servicios"],
  ["Portafolio", "#portafolio"],
  ["Proceso", "#proceso"],
  ["Contacto", "#contacto"],
] as const;

const services = [
  { icon: Monitor, title: "Diseño gráfico digital", text: "Identidad para redes sociales, presentaciones, piezas web y materiales digitales coherentes con tu marca." },
  { icon: Printer, title: "Diseño para medios impresos", text: "Tarjetas, folletos, carteles, papelería y empaques listos para imprenta, cuidando cada detalle." },
  { icon: Lightbulb, title: "Consultoría en diseño", text: "Te acompaño a ordenar tus ideas, definir tu estilo visual y tomar decisiones de diseño con criterio." },
];

const steps = [
  ["01", "Conversación", "Hablamos de tu proyecto, tus objetivos y tu público."],
  ["02", "Propuesta", "Defino una dirección visual y un plan de trabajo claro."],
  ["03", "Diseño", "Desarrollo las piezas y las ajustamos juntas con tus comentarios."],
  ["04", "Entrega", "Recibes los archivos finales, listos para usar o imprimir."],
] as const;

const benefits = [
  { icon: Sparkles, title: "Creatividad", text: "Ideas propias, pensadas para tu proyecto." },
  { icon: UserRound, title: "Atención personalizada", text: "Trato directo conmigo en cada etapa." },
  { icon: Layers, title: "Soluciones versátiles", text: "Del formato digital al impreso." },
  { icon: ShieldCheck, title: "Seguridad digital", text: "Buenas prácticas al compartir y entregar archivos." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b bg-background/85 px-6 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4">
          <a href="#inicio" aria-label="Diana García Serrano, inicio" className="shrink-0">
            <img src={logoMain.url} alt="Diana Garcia · Consultoría en diseño gráfico" width={805} height={194} className="h-11 w-auto" />
          </a>
          <nav className="hidden items-center gap-8 text-sm md:flex">
            {nav.map(([l, h]) => <a key={h} href={h} className="text-muted-foreground transition-colors hover:text-foreground">{l}</a>)}
          </nav>
          <Button asChild size="sm"><a href="#agenda">Agenda una cita</a></Button>
        </div>
      </header>

      <section id="inicio" className="px-6 pb-24 pt-20 md:pb-36 md:pt-32">
        <div className="mx-auto max-w-6xl animate-fade-up">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sage-strong">Diseño gráfico · Consultoría</p>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.1] md:text-6xl">
            Diseño estratégico para comunicar tus ideas con <span className="italic text-primary/80">claridad</span> y confianza
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Creo piezas digitales e impresas que conectan con tu público, con un enfoque cuidadoso, funcional y consciente de la seguridad digital.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg"><a href="#agenda">Agenda una cita <ArrowRight /></a></Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent"><a href="#servicios">Ver servicios</a></Button>
          </div>
        </div>
      </section>

      <Section id="sobre-mi" tone="white">
        <div className="grid gap-12 md:grid-cols-[1fr_1.3fr] md:items-center">
          <div className="aspect-[4/5] overflow-hidden rounded-lg bg-blush">
            <img src={dianaPhoto.url} alt="Diana García Serrano, diseñadora gráfica" loading="lazy" decoding="async" width={800} height={1000} className="h-full w-full object-cover" />
          </div>
          <div>
            <SectionHeading eyebrow="Sobre mí" title="Hola, soy Diana" />
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>Soy diseñadora gráfica. Ayudo a emprendedores, profesionales, estudiantes y pequeños negocios a comunicar lo que hacen con piezas visuales claras y atractivas.</p>
              <p>Complemento mi perfil con conocimientos en ciberseguridad, lo que me permite trabajar con una mirada más completa: diseño que funciona y que se cuida en el entorno digital.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="servicios">
        <SectionHeading eyebrow="Servicios" title="Cómo puedo ayudarte" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map(({ icon: Icon, title, text }) => (
            <article key={title} className="group rounded-lg border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <Icon className="size-7 text-sand" strokeWidth={1.5} />
              <h3 className="mt-6 text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="portafolio" tone="white">
        <SectionHeading eyebrow="Portafolio" title="Proyectos recientes" intro="Una selección de trabajos de diseño digital, impreso e identidad visual." />
        <PortfolioGallery />
      </Section>

      <Section id="proceso" tone="ivory">
        <SectionHeading eyebrow="Cómo trabajo" title="Cuatro pasos, de la idea a la entrega" />
        <ol className="mt-14 grid gap-10 md:grid-cols-4">
          {steps.map(([n, t, d]) => (
            <li key={n} className="border-t-2 border-sage pt-6">
              <span className="font-heading text-sm font-semibold text-sage-strong">{n}</span>
              <h3 className="mt-2 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="diferenciador" tone="navy">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sage">Mi diferenciador</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">Diseño con una perspectiva de seguridad digital</h2>
          </div>
          <div className="space-y-4 leading-relaxed text-primary-foreground/80">
            <p>Mis conocimientos en ciberseguridad enriquecen la forma en que trabajo: cuido cómo se comparten y entregan los archivos, y te oriento sobre buenas prácticas al publicar tus materiales.</p>
            <p className="text-sm text-primary-foreground/60">No ofrezco auditorías ni consultoría técnica en ciberseguridad; es una mirada complementaria a mi trabajo de diseño.</p>
          </div>
        </div>
      </Section>

      <Section id="beneficios">
        <SectionHeading eyebrow="Beneficios" title="Por qué trabajar conmigo" />
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <div className="flex size-12 items-center justify-center rounded-full bg-blush"><Icon className="size-5 text-sand" strokeWidth={1.5} /></div>
              <h3 className="mt-5 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="agenda" tone="white">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Agenda" title="Tu próxima gran idea merece un gran diseño" intro="Cuéntame sobre tu proyecto y te contactaré para agendar una primera conversación." />
            <div className="mt-10 flex min-h-56 flex-col items-center justify-center rounded-lg border bg-background p-8 text-center" data-calendar-embed>
              <CalendarDays className="size-8 text-sand" strokeWidth={1.5} />
              <p className="mt-4 font-semibold">Agenda en línea</p>
              <p className="mt-1 text-sm text-muted-foreground">Abre Google Calendar para consultar mi calendario.</p>
              <Button asChild className="mt-6">
                <a href={CALENDAR_URL} target="_blank" rel="noreferrer">Abrir Google Calendar <ArrowRight /></a>
              </Button>
            </div>
          </div>
          <div id="contacto"><ConsultationForm /></div>
        </div>
      </Section>

      <footer className="bg-primary px-6 py-14 text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <img src={logoLight.url} alt="Diana Garcia · Consultoría en diseño gráfico" width={726} height={120} className="h-12 w-auto" />
            <p className="mt-3 text-sm text-primary-foreground/60">Diseño gráfico y consultoría</p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:text-sand"><Mail className="size-4" />{EMAIL}</a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-sand"><Linkedin className="size-5" /></a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-sand"><Instagram className="size-5" /></a>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-6xl text-xs text-primary-foreground/50">© {new Date().getFullYear()} Diana. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
