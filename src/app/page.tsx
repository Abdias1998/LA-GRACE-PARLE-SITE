import Link from "next/link";
import { HeroSlider } from "@/components/HeroSlider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Newsletter } from "@/components/ui/Newsletter";
import { foundations, quickFacts } from "@/data/site";
import { MINISTRIES_HOME } from "@/data/ministries";
import { MESSAGES } from "@/data/messages";
import { GALLERY } from "@/data/gallery";

const GALLERY_PREVIEW = GALLERY.slice(0, 6);

export default function HomePage() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────── */}
      <HeroSlider />

      {/* ── Announcement Banner ──────────────────────────── */}
      <Reveal>
        <section className="relative overflow-hidden border-b border-ink-line bg-ink-card/50">
          <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-5 sm:px-6 lg:px-8">
            <span className="hidden sm:grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold/15 font-display text-sm font-bold text-gold">
              01
            </span>
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Hand Of Hope</p>
              <h3 className="mt-1 font-display text-lg font-bold text-cream sm:text-xl">
                <Link href="/hand-of-hope" className="transition hover:text-gold">
                  Joignez-vous à nous pour façonner un monde meilleur
                </Link>
              </h3>
              <p className="mt-1 text-sm text-mist">
                Aide humanitaire, éducation et solidarité au Bénin et en Afrique de l'Ouest.
              </p>
            </div>
            <Link
              href="/hand-of-hope"
              className="hidden shrink-0 rounded-full border border-gold/40 px-5 py-2.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink sm:inline-flex"
            >
              Découvrir →
            </Link>
          </div>
        </section>
      </Reveal>

      {/* ── Welcome + 7 Foundations ──────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Bienvenue"
            title={<>Bien plus qu'une <span className="gold-text">Fondation</span>, un mouvement</>}
            subtitle="La Grâce Parle est une fondation à but non lucratif dédiée à l'éducation, à la solidarité et à l'amour du Christ, fondée par le prophète Samuel Dalum."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {foundations.slice(0, 4).map((f, i) => (
              <Reveal key={f.n} delay={i * 80}>
                <div className="group rounded-2xl border border-ink-line bg-ink-card/60 p-6 card-lift">
                  <span className="font-display text-xs font-bold text-gold/60">{f.n}</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-cream">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{f.text}</p>
                  <p className="mt-3 text-xs font-medium text-gold/80">{f.verse}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={400}>
            <div className="mt-8 flex justify-center">
              <Link
                href="/a-propos#fondations"
                className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-6 py-3 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink"
              >
                Découvrir les 7 fondations
                <span aria-hidden>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Marquee Quick Facts ──────────────────────────── */}
      <div className="relative overflow-hidden border-y border-ink-line bg-ink-soft py-4" aria-hidden>
        <div className="animate-marquee flex whitespace-nowrap gap-10">
          {[...quickFacts, ...quickFacts].map((f, i) => (
            <span key={i} className="flex items-center gap-3 text-sm text-mist/60">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold/50" />
              <span className="font-display font-semibold">{f.key}</span>
              <span className="text-mist/40">{f.desc}</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Latest Messages ──────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-ink-soft/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Enseignements"
            title="Derniers messages"
            subtitle="Écoutez la Parole prêchée, pour grandir dans la foi, où que vous soyez."
          />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {MESSAGES.slice(0, 3).map((msg, i) => (
              <Reveal key={msg.slug} delay={i * 100}>
                <a
                  href={`https://youtu.be/${msg.ytId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group block rounded-2xl border border-ink-line bg-ink-card/60 overflow-hidden card-lift"
                >
                  <div className="relative aspect-video bg-ink">
                    <img
                      src={`https://i.ytimg.com/vi/${msg.ytId}/hqdefault.jpg`}
                      alt={msg.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                      <span className="grid h-14 w-14 place-items-center rounded-full bg-gold/90">
                        <svg viewBox="0 0 24 24" className="h-6 w-6 text-ink" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                      </span>
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-mist">{msg.date}</p>
                    <h3 className="mt-2 font-display text-base font-bold leading-snug text-cream line-clamp-2 group-hover:text-gold transition-colors">
                      {msg.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-mist">{msg.author}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal delay={300}>
            <div className="mt-10 text-center">
              <Link
                href="/messages"
                className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-6 py-3 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink"
              >
                Tous les messages →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Ministries ───────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="S'engager"
            title="Nos actions"
            subtitle="Trois branches d'action qui structurent notre engagement : Centre La Grâce Parle, Orchestre Philharmonie et Hand Of Hope."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MINISTRIES_HOME.map((m, i) => (
              <Reveal key={m.slug} delay={i * 60}>
                <Link
                  href={`/ministeres#${m.slug}`}
                  className="group flex items-start gap-4 rounded-2xl border border-ink-line bg-ink-card/60 p-6 card-lift"
                >
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold/15">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-cream group-hover:text-gold transition-colors">
                      {m.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-mist">{m.short}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={400}>
            <div className="mt-10 text-center">
              <Link
                href="/ministeres"
                className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-6 py-3 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink"
              >
                Découvrir nos ministères →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Gallery Preview ───────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-ink-soft/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="En images"
            title="La vie de la Fondation"
            subtitle="Cultes, conventions, louange, prière, jeunesse : quelques instants saisis au cœur de la maison."
          />
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
            {GALLERY_PREVIEW.map((item, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-gold">{item.category}</span>
                    <p className="mt-1 text-sm font-medium text-cream">{item.caption}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={300}>
            <div className="mt-10 text-center">
              <Link
                href="/galerie"
                className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-6 py-3 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink"
              >
                Voir toute la galerie →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Nos actions : Philharmonie & Hand Of Hope ─────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Nos actions"
            title="Deux branches, un même élan"
            subtitle="La culture avec l'Orchestre Philharmonie, l'humanitaire avec Hand Of Hope : deux façons concrètes de servir et d'émerveiller."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <Link href="/philharmonie" className="group relative block overflow-hidden rounded-3xl border border-ink-line card-lift">
                <div className="relative aspect-[16/10]">
                  <img src="/images/gallery/louange-basse.jpg" alt="L'Orchestre Philharmonie La Grâce Parle" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Branche musicale</span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-cream">L'Orchestre Philharmonie</h3>
                  <p className="mt-2 text-sm text-mist">La formation musicale la plus emblématique de la sous-région : jeux de cordes, vents et percussions.</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold">Découvrir <span className="transition-transform group-hover:translate-x-1">→</span></span>
                </div>
              </Link>
            </Reveal>
            <Reveal delay={150}>
              <Link href="/hand-of-hope" className="group relative block overflow-hidden rounded-3xl border border-ink-line card-lift">
                <div className="relative aspect-[16/10]">
                  <img src="/images/gallery/social-equipe.jpg" alt="Hand Of Hope, l'action humanitaire de la Fondation" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Branche humanitaire</span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-cream">Hand Of Hope</h3>
                  <p className="mt-2 text-sm text-mist">Aide d'urgence, éducation, santé et solidarité : façonner un monde meilleur, main dans la main.</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold">Découvrir <span className="transition-transform group-hover:translate-x-1">→</span></span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Donation Section ──────────────────────────────── */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-ink-soft via-ink to-ink-soft" aria-hidden />
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-gold/5 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Chaque don compte"
            title={<>Semmez pour la <span className="gold-text">transformation</span></>}
            subtitle="Votre générosité soutient l'éducation, la solidarité, l'action humanitaire et les projets de la Fondation La Grâce Parle."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {[
              { n: "1", title: "Dîme", text: "Honorer Dieu avec la dîme de vos revenus." },
              { n: "2", title: "Offrande", text: "Semer librement pour soutenir nos actions." },
              { n: "3", title: "Projet humanitaire", text: "Financer l'éducation et la solidarité." },
            ].map((d, i) => (
              <Reveal key={d.n} delay={i * 100}>
                <div className="rounded-2xl border border-ink-line bg-ink-card/60 p-6 text-center card-lift">
                  <span className="font-display text-sm font-bold text-gold/60">{d.n}</span>
                  <h3 className="mt-2 font-display text-xl font-bold text-cream">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{d.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={400}>
            <div className="mt-10 text-center">
              <Link
                href="/donner#faire-un-don"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold text-ink transition hover:bg-gold-soft"
              >
                Faire un don →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Newsletter ───────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Newsletter />
          </Reveal>
        </div>
      </section>
    </>
  );
}