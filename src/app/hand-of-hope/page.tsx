import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import { site } from "@/data/site";

const MISSIONS = [
  { icon: "🩺", title: "Santé", text: "Accès aux soins, campagnes de sensibilisation et soutien aux malades." },
  { icon: "🎓", title: "Éducation", text: "Scolarisation, parrainage scolaire et soutien scolaire des enfants vulnérables." },
  { icon: "🍚", title: "Aide alimentaire", text: "Distributions de vivres et repas pour les familles dans le besoin." },
  { icon: "🌍", title: "Protection de l'environnement", text: "Actions de reboisement, d'assainissement et de sensibilisation écologique." },
  { icon: "🧵", title: "Culture & artisanat", text: "Valorisation de la culture locale et soutien aux artisans." },
  { icon: "⚖️", title: "Droits de l'homme", text: "Accompagnement des plus vulnérables vers leurs droits fondamentaux." },
];

const PROMISES = [
  { n: "01", title: "Solidarité", text: "Être aux côtés des familles éprouvées, sans exclusion." },
  { n: "02", title: "Éducation", text: "Donner aux enfants et aux jeunes les clés de leur avenir." },
  { n: "03", title: "Développement", text: "Des actions durables, au service du long terme." },
];

export default function HandOfHopePage() {
  return (
    <>
      <PageHero
        title="Hand Of Hope"
        eyebrow="Branche humanitaire"
        image="/images/gallery/social-equipe.jpg"
        crumb={{ href: "/", label: "Hand Of Hope" }}
      >
        <p className="text-mist">
          Joignez-vous à nous pour façonner un monde meilleur. Aide d'urgence, éducation et espoir au Bénin et en Afrique de l'Ouest.
        </p>
      </PageHero>

      {/* ── Mission ──────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Notre mission humanitaire"
            title="Un monde meilleur pour tous"
            subtitle="Hand Of Hope répond aux besoins physiques, émotionnels et spirituels des communautés, en suivant l'enseignement de Jésus-Christ sur l'amour et la solidarité."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MISSIONS.map((m, i) => (
              <Reveal key={m.title} delay={i * 80}>
                <div className="rounded-2xl border border-ink-line bg-ink-card/60 p-6 card-lift">
                  <span className="text-3xl">{m.icon}</span>
                  <h3 className="mt-3 font-display text-lg font-bold text-cream">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Promises ─────────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-ink-soft/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Nos engagements" title="Ce que Hand Of Hope promet" />
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {PROMISES.map((p, i) => (
              <Reveal key={p.n} delay={i * 100}>
                <div className="rounded-2xl border border-ink-line bg-ink-card/60 p-6 text-center card-lift">
                  <span className="font-display text-2xl font-black text-gold/30">{p.n}</span>
                  <h3 className="mt-2 font-display text-xl font-bold text-cream">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Donation CTA ─────────────────────────────────── */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-ink-soft via-ink to-ink-soft" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-cream sm:text-4xl">
              Façonner un <span className="gold-text">monde meilleur</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-mist">
              Chaque don, chaque main tendue, change durablement une vie. Rejoignez le mouvement Hand Of Hope.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/donner#faire-un-don" className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft">Faire un don →</Link>
              <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Bonjour, je souhaite rejoindre les actions Hand Of Hope.")}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 px-7 py-3.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">Devenir bénévole</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}