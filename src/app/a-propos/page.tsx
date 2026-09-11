import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import Link from "next/link";

const TIMELINE = [
  { year: "2022", title: "Les premières actions", text: "Le prophète Samuel Dalum lance les premières actions de la fondation, porté par la conviction d'éduquer et de secourir les communautés béninoises." },
  { year: "2024", title: "L'Orchestre Philharmonie", text: "La branche musicale voit le jour : l'Orchestre Philharmonie La Grâce Parle, composé de jeunes talentueux, accompagne les événements de la fondation." },
  { year: "Janv. 2025", title: "Centre La Grâce Parle", text: "Le centre est inauguré à Jéricho, Cotonou : un lieu dédié à la formation, à la prière et aux actions communautaires." },
  { year: "2026", title: "Hand Of Hope", text: "La branche humanitaire se structure : aide d'urgence, distribution, accès à l'éducation et à la santé pour les plus vulnérables." },
];

const FOUNDATIONS = [
  { n: "01", title: "Éducation", verse: "Proverbes 22:6", text: "Éduquer et former les jeunes et les adultes pour bâtir une génération responsable et instruite." },
  { n: "02", title: "Solidarité", verse: "Galates 6:2", text: "Accompagner les familles et les communautés dans les moments de besoin par des actions concrètes." },
  { n: "03", title: "Environnement", verse: "Genèse 2:15", text: "Protéger et préserver la création de Dieu pour les générations futures." },
  { n: "04", title: "Culture locale", verse: "Ecclésiaste 3:1", text: "Promouvoir et valoriser la richesse culturelle des communautés béninoises." },
  { n: "05", title: "Droits de l'homme", verse: "Luc 4:18", text: "Défendre la dignité humaine et accompagner les plus vulnérables vers la liberté." },
  { n: "06", title: "Aide humanitaire", verse: "Matthieu 25:35", text: "Apporter aide et espoir aux populations sinistrées et aux communautés marginalisées." },
  { n: "07", title: "Santé & bien-être", verse: "3 Jean 1:2", text: "Promouvoir l'accès aux soins de santé et le bien-être physique et spirituel de tous." },
];

const VALUES = [
  { letter: "C", title: "Compassion", text: "Incarner l'amour et la miséricorde de Dieu envers les nécessiteux.", ref: "Philippiens 2:5" },
  { letter: "H", title: "Humilité", text: "Servir avec humilité dans les relations et la soumission à Dieu.", ref: "1 Pierre 5:5" },
  { letter: "R", title: "Responsabilité", text: "Assumer fidèlement ce qui nous est confié.", ref: "Luc 12:48" },
  { letter: "I", title: "Influence", text: "Briller comme des flambeaux au milieu de notre génération.", ref: "Philippiens 2:15" },
  { letter: "S", title: "Service", text: "Servir Dieu et les autres à l'exemple de Jésus.", ref: "Matthieu 23:11" },
  { letter: "T", title: "Tempérance", text: "Vivre le fruit de l'Esprit avec maîtrise de soi.", ref: "Galates 5:22-23" },
];

const BELIEFS = [
  "La Bible est la Parole inspirée de Dieu, notre autorité suprême en matière de foi et de vie.",
  "Il y a un seul Dieu, éternel, révélé en trois personnes : le Père, le Fils et le Saint-Esprit.",
  "Jésus-Christ, Fils de Dieu, est mort et ressuscité pour notre salut ; il est le seul Sauveur et Seigneur.",
  "Le salut est un don de la grâce de Dieu, reçu par la foi, qui produit la nouvelle naissance.",
  "Le baptême par immersion est un acte d'obéissance, sur profession de foi personnelle.",
  "Le Saint-Esprit et ses dons équipent le croyant pour une vie sainte et un service puissant.",
  "L'Église est le corps de Christ, appelée à adorer, faire des disciples et manifester le Royaume.",
  "Jésus-Christ reviendra ; nous croyons à la résurrection et à la vie éternelle.",
];

const LEADERSHIP = [
  { role: "Fondateur & Visionnaire", desc: "Le prophète Samuel Dalum, fondateur de la Fondation La Grâce Parle, oriente la vision et les orientations stratégiques.", members: ["Prophète Samuel Dalum"] },
  { role: "Direction Générale", desc: "Pilotage opérationnel et exécution de la vision au quotidien." },
  { role: "Branche Philharmonie", desc: "L'Orchestre Philharmonie La Grâce Parle — musique, culture et événements." },
  { role: "Hand Of Hope", desc: "Branche humanitaire : aide d'urgence, éducation et solidarité." },
  { role: "Centre La Grâce Parle", desc: "Formation, prière et actions communautaires." },
  { role: "Les bénévoles", desc: "Soutien bénévole et engagement au service des communautés." },
];

const FAQ = [
  { q: "Quel est le but de la Fondation La Grâce Parle ?", a: "La Fondation La Grâce Parle est une organisation à but non lucratif dédiée à l'éducation, à la solidarité, à l'environnement, à la culture locale et à l'aide humanitaire au Bénin et en Afrique de l'Ouest." },
  { q: "Où se situe le centre ?", a: "Le Centre La Grâce Parle se trouve à Jéricho, face Santé pour tous, à Cotonou, Bénin." },
  { q: "Comment puis-je contribuer ?", a: "Vous pouvez faire un don, devenir bénévole ou nous rejoindre lors de nos événements. Consultez nos pages « Donner » et « Hand Of Hope »." },
  { q: "Organisez-vous des événements ?", a: "Oui, nous organisons des brigades de prière, des distributions, des concerts avec l'Orchestre Philharmonie et des actions solidaires." },
  { q: "Comment contacter la fondation ?", a: "Par email à contact@lagraceparle.org, par WhatsApp au +229 97 96 38 96, ou via nos réseaux sociaux." },
];

export default function AProposPage() {
  return (
    <>
      <PageHero
        title="Fondation La Grâce Parle"
        eyebrow="À propos"
        image="/images/ban-a-propos.jpg"
        crumb={{ href: "/", label: "À propos" }}
      />

      {/* ── Histoire ────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Notre Histoire"
            title="Du prophète Samuel Dalum à une fondation panafricaine"
            subtitle="La Grâce Parle est née de la vision du prophète Samuel Dalum : éduquer, secourir et répandre l'amour du Christ au Bénin et au-delà."
          />
          <Reveal>
            <div className="mt-12 relative overflow-hidden rounded-3xl border border-ink-line">
              <img
                src="/images/temple-facade.jpg"
                alt="Le Centre La Grâce Parle à Jéricho, Cotonou"
                className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Le Centre</span>
                <p className="mt-2 font-display text-xl font-bold text-cream">La Grâce Parle · Jéricho, Cotonou</p>
                <p className="mt-1 text-sm text-mist">Inauguré en janvier 2025, lieu dédié à la formation, à la prière et aux actions communautaires.</p>
              </div>
            </div>
          </Reveal>
          <div className="mt-16 relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-ink-line hidden md:block" aria-hidden />
            <div className="space-y-12">
              {TIMELINE.map((t, i) => (
                <Reveal key={t.year} delay={i * 100}>
                  <div className="relative grid gap-6 md:grid-cols-[80px_1fr] md:items-start">
                    <div className="hidden md:flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-ink-soft font-display text-sm font-bold text-gold z-10">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="rounded-2xl border border-ink-line bg-ink-card/60 p-6">
                      <span className="text-xs font-semibold text-gold">{t.year}</span>
                      <h3 className="mt-2 font-display text-xl font-bold text-cream">{t.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-mist">{t.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Vision ──────────────────────────────────────── */}
      <section id="vision" className="py-20 lg:py-28 bg-ink-soft/50 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Notre Vision · Le mot du Fondateur</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-cream sm:text-4xl text-balance">
                L'évangile au service du <span className="gold-text">développement durable</span>
              </h2>
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-mist">
                <p>La Grâce Parle a pour vision d'apporter de l'aide, de l'espoir et de l'amour aux différentes communautés du Bénin et d'Afrique de l'Ouest, en suivant l'enseignement de Jésus-Christ sur l'amour et la solidarité.</p>
                <p>« Notre engagement est de répondre aux besoins physiques, émotionnels et spirituels des hommes, en œuvrant pour un monde meilleur pour tous. »</p>
                <p className="font-semibold text-gold">— Prophète Samuel Dalum, Fondateur</p>
              </div>
              <blockquote className="mt-6 border-l-4 border-gold/40 pl-5 text-lg font-medium italic text-cream/90">
                « Tu as fait d'eux des rois et des prêtres pour notre Dieu, et ils régneront sur la terre. »
                <cite className="mt-2 block text-sm font-normal not-italic text-mist">Apocalypse 5:10</cite>
              </blockquote>
            </Reveal>
            <Reveal delay={200}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-ink-line bg-ink-card">
                <img src="/images/pasteur.jpg" alt="Prophète Samuel Dalum" className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-ink/90 to-transparent p-6">
                  <p className="font-display text-lg font-bold text-cream">Prophète Samuel Dalum</p>
                  <p className="text-sm text-mist">Fondateur, La Grâce Parle</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 7 Fondations ────────────────────────────────── */}
      <section id="fondations" className="py-20 lg:py-28 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="La plateforme"
            title="Les 7 piliers de la Fondation"
            subtitle="La Fondation repose sur sept piliers qui structurent son engagement et son action."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {FOUNDATIONS.map((f, i) => (
              <Reveal key={f.n} delay={i * 80}>
                <div className="rounded-2xl border border-ink-line bg-ink-card/60 p-6 card-lift">
                  <span className="font-display text-2xl font-black text-gold/30">{f.n}</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-cream">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{f.text}</p>
                  <p className="mt-3 text-xs font-medium text-gold/80">{f.verse}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission ─────────────────────────────────────── */}
      <section id="mission" className="py-20 lg:py-28 bg-ink-soft/50 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Notre Mission" title="ÉDUCATION, SOLIDARITÉ, HOPE" />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {[
              { word: "S.A.L.U.T", subtitle: "SALUT", items: [
                { letter: "S", desc: "Sauver les âmes" },
                { letter: "A", desc: "Aimer sans condition" },
                { letter: "L", desc: "Libérer les captifs" },
                { letter: "U", desc: "Unir la famille" },
                { letter: "T", desc: "Témoigner de la grâce" },
              ]},
              { word: "G.L.O.I.R.E", subtitle: "GLOIRE", items: [
                { letter: "G", desc: "Grandir pour servir" },
                { letter: "L", desc: "Lumière dans la société" },
                { letter: "O", desc: "Obéir à la Parole" },
                { letter: "I", desc: "Influencer les nations" },
                { letter: "R", desc: "Rechercher Sa présence" },
                { letter: "E", desc: "Élever une génération" },
              ]},
            ].map((g, i) => (
              <Reveal key={g.word} delay={i * 150}>
                <div className="rounded-3xl border border-ink-line bg-ink-card/60 p-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-mist">{g.word}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-gold">{g.subtitle}</h3>
                  <ul className="mt-5 space-y-3">
                    {g.items.map((item) => (
                      <li key={item.letter} className="flex items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold/15 font-display text-sm font-bold text-gold">
                          {item.letter}
                        </span>
                        <span className="text-sm text-cream">{item.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Valeurs ─────────────────────────────────────── */}
      <section id="valeurs" className="py-20 lg:py-28 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Nos Valeurs" title="C.H.R.I.S.T" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.letter} delay={i * 80}>
                <div className="flex items-start gap-4 rounded-2xl border border-ink-line bg-ink-card/60 p-6 card-lift">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold to-amber-700 font-display text-xl font-black text-ink">
                    {v.letter}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-cream">{v.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-mist">{v.text}</p>
                    <p className="mt-2 text-xs font-medium text-gold/80">{v.ref}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Confession de foi ───────────────────────────── */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-ink-soft/50">
        <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-gold/5 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Confession de foi" title="Ce que nous croyons" />
          <Reveal>
            <div className="mt-14 mx-auto max-w-3xl space-y-4">
              {BELIEFS.map((b, i) => (
                <div
                  key={i}
                  className="flex gap-4 rounded-xl border border-ink-line bg-ink-card/60 px-5 py-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold/15 font-display text-xs font-bold text-gold">
                    {i + 1}
                  </span>
                  <p className="text-[15px] leading-relaxed text-cream/90">{b}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Leadership ──────────────────────────────────── */}
      <section id="leadership" className="py-20 lg:py-28 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Gouvernance" title="Notre leadership"             subtitle="La Fondation La Grâce Parle est conduite par une équipe passionnée au service de la vision du prophète Samuel Dalum." />
          <div className="mt-14 mx-auto max-w-3xl space-y-4">
            {LEADERSHIP.map((l, i) => (
              <Reveal key={l.role} delay={i * 80}>
                <div className="rounded-xl border border-ink-line bg-ink-card/60 px-6 py-5">
                  <h3 className="font-display text-base font-bold text-cream">{l.role}</h3>
                  <p className="mt-1 text-sm text-mist">{l.desc}</p>
                  {l.members ? (
                    <div className="mt-3 flex items-center gap-3">
                      <div className="h-10 w-10 overflow-hidden rounded-full bg-ink">
                        <img src="/images/pasteur.jpg" alt="" className="h-full w-full object-cover" loading="lazy" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-cream">{l.members[0]}</p>
                        <p className="text-xs text-gold">Fondateur</p>
                      </div>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-ink-soft/50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Doutes & Découvertes" title="Questions fréquentes" />
          <div className="mt-14">
            <Accordion faqs={FAQ} />
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-cream sm:text-4xl">Rejoignez la Fondation</h2>
            <p className="mt-4 max-w-lg mx-auto text-mist">Que vous soyez en recherche d'une communauté d'entraide ou désireux de servir, vous avez votre place parmi nous.</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/nous-rejoindre#premiere-visite" className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft">
                Planifier ma visite →
              </Link>
              <Link href="/donner" className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 px-7 py-3.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">
                Faire un don
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}