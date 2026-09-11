import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const UPCOMING = [
  {
    title: "Jeûne des Jeunes 2026",
    tag: "Grand rassemblement",
    date: "Samedi 26 septembre 2026",
    location: "Centre La Grâce Parle · Jéricho, Cotonou",
    desc: "Une journée de jeûne, d'enseignement et de célébration pour toute la jeunesse.",
    href: "/conference",
    image: "/images/jeune-des-jeunes-affiche.jpg",
  },
];

const PAST = [
  { title: "Culte d'action de grâce", date: "Dimanche 18 janvier 2026", desc: "Rendons grâce pour les bienfaits de l'année écoulée." },
  { title: "Veillée de louange", date: "Vendredi 27 février 2026", desc: "Une soirée de louange et d'adoration dans la présence de Dieu." },
  { title: "Convention de printemps", date: "Samedi 21 mars 2026", desc: "Trois jours d'enseignement et de ministère avec des invités." },
];

export default function EvenementsPage() {
  return (
    <>
      <PageHero
        title="Nos Événements"
        eyebrow="Agenda"
        image="/images/ban-evenements.jpg"
        crumb={{ href: "#top", label: "Événements" }}
      >
        <p className="text-mist">Des rendez-vous pour prier, apprendre et servir ensemble. Rejoignez-nous lors des temps forts de la Fondation.</p>
      </PageHero>

      {/* ── Upcoming ────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="À venir" title="Prochains événements" />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {UPCOMING.map((e, i) => (
              <Reveal key={e.title} delay={i * 100}>
                <Link href={e.href} className="group flex flex-col overflow-hidden rounded-3xl border border-ink-line bg-ink-card/60 card-lift">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img src={e.image} alt={e.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">{e.tag}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs text-mist">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                      {e.date}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-cream group-hover:text-gold transition-colors">{e.title}</h3>
                    <p className="mt-1 text-sm text-gold/80">{e.location}</p>
                    <p className="mt-3 text-sm leading-relaxed text-mist">{e.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                      Découvrir le programme
                      <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={200}>
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-ink-line bg-ink-card/30 p-8 text-center">
                <span className="text-3xl">🗓️</span>
                <h3 className="mt-4 font-display text-lg font-semibold text-cream">L'agenda se remplit</h3>
                <p className="mt-2 max-w-xs text-sm text-mist">De nouveaux rendez-vous sont annoncés régulièrement. Restez connectés sur nos canaux.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Past events ─────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-ink-soft/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Rétrospective" title="Événements passés" />
          <div className="mt-14 space-y-4">
            {PAST.map((e, i) => (
              <Reveal key={e.title} delay={i * 80}>
                <div className="flex flex-col gap-2 rounded-2xl border border-ink-line bg-ink-card/60 px-6 py-5 sm:flex-row sm:items-center sm:gap-6">
                  <span className="w-44 shrink-0 text-xs font-medium text-gold">{e.date}</span>
                  <div className="flex-1">
                    <h3 className="font-display text-base font-bold text-cream">{e.title}</h3>
                    <p className="text-sm text-mist">{e.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────── */}
      <section className="py-16 border-t border-ink-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-cream sm:text-3xl">Prêt à servir les autres ?</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-mist">Chaque événement se vit grâce à des serviteurs dévoués. Rejoignez une équipe et mettez vos dons au service de la Fondation.</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/nous-rejoindre#servir" className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft">Rejoindre une équipe →</Link>
              <Link href="/contact#nous-contacter" className="inline-flex items-center justify-center rounded-full border border-gold/30 px-7 py-3.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">Nous contacter</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}