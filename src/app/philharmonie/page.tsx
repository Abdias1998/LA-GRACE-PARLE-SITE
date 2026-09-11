import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import { site } from "@/data/site";

const FACTS = [
  { n: "01", title: "Cordes, vents & percussions", text: "Une variété d'instruments à cordes, à vent et à percussions composent ce grand ensemble symphonique." },
  { n: "02", title: "Chef d'orchestre expérimenté", text: "Sous une baguette chevronnée, l'orchestre donne vie à des compositions classiques et contemporaines." },
  { n: "03", title: "Des jeunes talentueux", text: "La philharmonie réunit de jeunes musiciens passionnés, fierté de la sous-région." },
  { n: "04", title: "Un trésor culturel", text: "Une célébration de la musique dans toute sa splendeur, qui inspire et émeut les publics." },
];

const REPERTOIRE = [
  { title: "Chef-d'œuvre classique", desc: "Des pièces intemporelles interprétées avec rigueur et émotion." },
  { title: "Compositions contemporaines", desc: "Des créations originales qui mêlent traditions et modernité." },
  { title: "Cantiques & louange", desc: "La musique au service de l'adoration lors des rassemblements de la Fondation." },
  { title: "Ambiance & divertissement", desc: "Des concerts publics pour porter la culture bien au-delà des murs du centre." },
];

export default function PhilharmoniePage() {
  return (
    <>
      <PageHero
        title="L'Orchestre Philharmonie"
        eyebrow="La Grâce Parle"
        image="/images/gallery/louange-basse.jpg"
        crumb={{ href: "/", label: "Philharmonie" }}
      >
        <p className="text-mist">
          L'une des formations musicales les plus prestigieuses et emblématiques de la sous-région. Un voyage musical captivant, porté par la jeunesse.
        </p>
      </PageHero>

      {/* ── Intro ────────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Notre branche musicale</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-cream sm:text-4xl text-balance">
                L'harmonie enchanteresse de la <span className="gold-text">jeunesse</span>
              </h2>
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-mist">
                <p>
                  L'orchestre philharmonique est l'une des formations musicales les plus prestigieuses et emblématiques de la sous-région. Composé de jeunes talentueux jouant une variété d'instruments à cordes, à vent et à percussions, cet ensemble symphonique crée une harmonie enchanteresse.
                </p>
                <p>
                  Sous la baguette d'un chef d'orchestre expérimenté, la philharmonie donne vie à des compositions classiques et contemporaines, transportant son public dans un voyage musical captivant.
                </p>
                <p>
                  Les mélodies majestueuses et les sonorités époustouflantes de l'orchestre sont une célébration de la musique dans toute sa splendeur, incarnant l'élégance, la passion et la virtuosité : un véritable trésor culturel qui continue à inspirer et à émouvoir les auditoires du monde entier.
                </p>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-ink-line">
                <img src="/images/gallery/louange-clavier.jpg" alt="L'Orchestre Philharmonie La Grâce Parle en concert" className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-ink/90 to-transparent p-6">
                  <p className="font-display text-lg font-bold text-cream">L'Orchestre Philharmonie</p>
                  <p className="text-sm text-mist">Une élite musicale au service de la culture et de l'émerveillement.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Facts ────────────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-ink-soft/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Pourquoi la Philharmonie" title="Une excellence au service de tous" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {FACTS.map((f, i) => (
              <Reveal key={f.n} delay={i * 100}>
                <div className="rounded-2xl border border-ink-line bg-ink-card/60 p-6 card-lift">
                  <span className="font-display text-2xl font-black text-gold/30">{f.n}</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-cream">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Répertoire ───────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Le répertoire" title="Classique & contemporain" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REPERTOIRE.map((r, i) => (
              <Reveal key={r.title} delay={i * 80}>
                <div className="rounded-2xl border border-ink-line bg-ink-card/60 p-6 card-lift">
                  <h3 className="font-display text-base font-bold text-cream">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-ink-soft/50 border-t border-ink-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-cream sm:text-4xl">Vivre un concert de la Philharmonie ?</h2>
            <p className="mt-4 max-w-lg mx-auto text-mist">Suivez nos réseaux et notre radio pour ne manquer aucune représentation.</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <a href={site.socials.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft">Regarder sur YouTube</a>
              <a href={site.socials.radio} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 px-7 py-3.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">Écouter la radio</a>
              <Link href="/donner" className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 px-7 py-3.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">Faire un don</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}