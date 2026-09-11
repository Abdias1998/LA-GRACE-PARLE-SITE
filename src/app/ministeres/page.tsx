import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { MINISTRIES } from "@/data/ministries";

export default function MinisteresPage() {
  return (
    <>
      <PageHero
        title="Centre La Grâce Parle"
        eyebrow="Nos actions"
        image="/images/ban-ministeres.jpg"
        crumb={{ href: "#top", label: "Nos actions" }}
      >
        <p className="text-mist italic">« Que chacun mette au service des autres le don qu'il a reçu. » · 1 Pierre 4:10</p>
        <p className="mt-3 text-mist">Le Centre La Grâce Parle organise aussi la branche musicale <Link href="/philharmonie" className="gold-text font-semibold hover:underline">L'Orchestre Philharmonie</Link> et la branche humanitaire <Link href="/hand-of-hope" className="gold-text font-semibold hover:underline">Hand Of Hope</Link>.</p>
      </PageHero>

      {/* Quick nav */}
      <div className="border-b border-ink-line bg-ink-soft/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="scrollbar-none flex gap-2 overflow-x-auto">
            <a href="/philharmonie" className="shrink-0 rounded-full border border-gold px-4 py-1.5 text-xs font-semibold text-gold transition hover:bg-gold hover:text-ink">
              🎻 Orchestre Philharmonie
            </a>
            <a href="/hand-of-hope" className="shrink-0 rounded-full border border-gold px-4 py-1.5 text-xs font-semibold text-gold transition hover:bg-gold hover:text-ink">
              🤝 Hand Of Hope
            </a>
            {MINISTRIES.map((m) => (
              <a key={m.slug} href={`#${m.slug}`}
                className="shrink-0 rounded-full border border-ink-line px-4 py-1.5 text-xs font-semibold text-cream transition hover:border-gold hover:text-gold">
                {m.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Departments */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {MINISTRIES.map((m, i) => (
            <Reveal key={m.slug}>
              <div id={m.slug} className={`grid scroll-mt-28 gap-10 lg:grid-cols-2 lg:items-center ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-ink-line">
                  <img src={m.image} alt={m.name} className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-ink/90 to-transparent p-5">
                    <blockquote className="text-sm italic text-cream/90">« {m.verse} »</blockquote>
                    <p className="mt-1 text-xs text-gold">{m.verseRef}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Département</p>
                  <h2 className="mt-3 font-display text-2xl font-bold text-cream sm:text-3xl">{m.name}</h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-mist">{m.long}</p>
                  <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                    <div className="rounded-xl border border-ink-line bg-ink-card/60 px-4 py-3">
                      <p className="text-xs text-mist">Responsable</p>
                      <p className="mt-0.5 font-medium text-cream">Bientôt communiqué</p>
                    </div>
                    <div className="rounded-xl border border-ink-line bg-ink-card/60 px-4 py-3">
                      <p className="text-xs text-mist">Rencontres</p>
                      <p className="mt-0.5 font-medium text-cream">Horaires bientôt communiqués</p>
                    </div>
                  </div>
                  <Link href={`/nous-rejoindre?domaine=${m.slug}#formulaire`}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-gold-soft">
                    Rejoindre ce département →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Not sure CTA */}
      <section className="py-16 bg-ink-soft/50 border-t border-ink-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <SectionHeading
              eyebrow="Accompagnement"
              title="Vous ne savez pas encore où servir ?"
              subtitle="Chacun a des dons. Laissez-nous vous accompagner pour découvrir les vôtres et trouver votre place."
            />
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/nous-rejoindre#servir" className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft">Être accompagné →</Link>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-gold/30 px-7 py-3.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">Nous contacter</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}