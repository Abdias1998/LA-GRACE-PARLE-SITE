"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Countdown } from "@/components/Countdown";
import { site } from "@/data/site";

const TARGET = "2026-09-26T08:00:00Z";

const PROGRAM = [
  { time: "07h00", title: "Accueil, installation et émargement", host: "Comité d'accueil / Logistique" },
  { time: "08h00", title: "Prière d'ouverture et présentation de l'agenda", host: "Maître(sse) de cérémonie" },
  { time: "08h15", title: "Mot de bienvenue, présentation du thème", host: "Pasteur Samuel Dalum" },
  { time: "08h30", title: "Temps de louange et d'adoration", host: "Équipe de louange" },
  { time: "09h00", title: "1er enseignement", host: "Pasteur Samuel Dalum" },
  { time: "09h45", title: "Intermède artistique", host: "Artiste invité" },
];

const WHY = [
  { n: "01", title: "Un cadre de consécration collective", text: "Une journée entière mise à part pour se recentrer sur l'essentiel." },
  { n: "02", title: "Un réveil spirituel durable", text: "Au-delà de l'émotion du moment : une transformation qui se prolonge bien après la journée." },
  { n: "03", title: "Une orientation pour l'avenir", text: "Des enseignements et des temps de prière pour aborder les saisons à venir avec assurance." },
  { n: "04", title: "Une jeunesse en synergie", text: "Un espace de rapprochement entre les églises et ministères partenaires, au service de la jeunesse." },
];

const SPEAKERS = [
  { initials: "SD", name: "Pasteur Samuel Dalum", role: "Pasteur fondateur, La Grâce Parle" },
  { initials: "CA", name: "Prophète Célestin Agboka", role: "Responsable de la Révélation des Fils de Dieu" },
  { initials: "MA", name: "Magloire Agbegnido", role: "Coach, formateur de Magloire Generation" },
  { initials: "JA", name: "Pasteur Jacques Amessan", role: "Invité spécial, évangéliste" },
];

const PARTNERS = [
  { name: "La Grâce Parle", role: "Organisateur principal", logo: "GP" },
  { name: "Révélation des Fils de Dieu", role: "Ministère prophétique", logo: "RF" },
  { name: "Magloire Generation", role: "Formation & coaching", logo: "MG" },
];

export default function ConferencePage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ first: "", last: "", email: "", phone: "", country: "Bénin", city: "", church: "" });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Inscription Conférence :\nNom : ${form.first} ${form.last}\nEmail : ${form.email}\nTéléphone : ${form.phone}\nPays : ${form.country}\nVille : ${form.city}\nÉglise : ${form.church}`
    );
    window.open(`https://wa.me/${site.whatsapp}?text=${msg}`, "_blank");
    setSent(true);
  }

  return (
    <>
      {/* ── Hero ────────────────────────────────────────── */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden pt-24">
        <div className="absolute inset-0 bg-gradient-to-br from-ink-soft via-ink to-ink" />
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-gold/10 blur-3xl" aria-hidden />
        <div className="absolute -left-32 bottom-0 h-[400px] w-[400px] rounded-full bg-gold/5 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-20 text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">Édition de Cotonou · Samedi 26 septembre 2026</p>
            <h1 className="mt-6 font-display text-4xl font-black leading-tight text-cream sm:text-6xl lg:text-7xl text-balance">
              Conférence des <span className="gold-text">Jeunes</span>
            </h1>
            <p className="mt-4 font-display text-xl font-semibold text-gold-soft sm:text-2xl">« Réquisitionnés pour Sa Gloire »</p>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.2em] text-mist">1 Samuel 16</p>

            <div className="mx-auto mt-8 max-w-md space-y-2 text-sm text-mist">
              <p>📍 Centre La Grâce Parle, Jéricho, Cotonou · Accueil dès 07h00 (soyez ponctuels)</p>
              <p>🎟️ Ouvert à toute la jeunesse · Inscription gratuite</p>
            </div>

            <div className="mt-12">
              <Countdown target={TARGET} />
            </div>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href="#inscription" className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-4 text-sm font-bold text-ink transition hover:bg-gold-soft">
                Je m'inscris →
              </a>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-gold/30 px-8 py-4 text-sm font-bold text-gold transition hover:bg-gold hover:text-ink">
                Canal WhatsApp
              </a>
            </div>
            <p className="mt-5 text-xs text-mist">L'inscription est gratuite et génère votre billet, affiché aussitôt et envoyé par e-mail.</p>
            <nav className="mt-8 flex items-center justify-center gap-2 text-xs text-mist" aria-label="Fil d'ariane">
              <Link href="/" className="transition hover:text-gold">Accueil</Link>
              <span>/</span>
              <a href="/evenements" className="transition hover:text-gold">Événements</a>
              <span>/</span>
              <span className="text-cream">Conférence des Jeunes</span>
            </nav>
          </Reveal>
        </div>
      </section>

      {/* ── Registration ────────────────────────────────── */}
      <section id="inscription" className="py-20 lg:py-28 bg-ink-soft/50 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Réservez votre place</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-cream sm:text-4xl">Inscription à la Conférence des Jeunes</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-mist">
                Votre billet (QR code) s'affiche aussitôt et vous est envoyé par e-mail. Présentez-le à l'accueil le 26 septembre. L'inscription est gratuite.
              </p>
            </Reveal>
            <Reveal delay={150}>
              {sent ? (
                <div className="rounded-3xl border border-gold/30 bg-ink-card/60 p-10 text-center">
                  <span className="grid mx-auto h-16 w-16 place-items-center rounded-full bg-gold/15 text-2xl text-gold">✓</span>
                  <h3 className="mt-4 font-display text-xl font-bold text-cream">Vous êtes inscrit·e !</h3>
                  <p className="mt-2 text-sm text-mist">Un lien vers le canal WhatsApp vous est proposé juste après.</p>
                  <a href={site.socials.radio} target="_blank" rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-gold-soft">Écouter la radio en direct</a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="rounded-3xl border border-ink-line bg-ink-card/60 p-8 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-medium text-mist">Prénom(s) *</label>
                      <input required value={form.first} onChange={(e) => setForm({ ...form, first: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-mist">Nom *</label>
                      <input required value={form.last} onChange={(e) => setForm({ ...form, last: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-mist">Email *</label>
                    <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-mist">Numéro (WhatsApp de préférence) *</label>
                    <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-medium text-mist">Pays *</label>
                      <select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream focus:border-gold focus:outline-none">
                        <option>Bénin</option><option>Togo</option><option>Ghana</option><option>Nigéria</option><option>Côte d'Ivoire</option><option>Burkina Faso</option><option>Niger</option><option>France</option><option>Autre</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-mist">Ville *</label>
                      <input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream focus:border-gold focus:outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-mist">Église / Organisation (facultatif)</label>
                    <input value={form.church} onChange={(e) => setForm({ ...form, church: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream focus:border-gold focus:outline-none" />
                  </div>
                  <label className="flex items-start gap-3">
                    <input type="checkbox" required className="mt-1 h-4 w-4 rounded accent-gold" />
                    <span className="text-xs text-mist leading-relaxed">Rester connecté·e : un lien vers le canal WhatsApp vous sera proposé juste après.</span>
                  </label>
                  <button type="submit" className="w-full rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft">
                    Je m'inscris et je reçois mon billet →
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Why ─────────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Pourquoi ce rassemblement" title="Ce que cette journée veut déposer" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {WHY.map((w, i) => (
              <Reveal key={w.n} delay={i * 80}>
                <div className="rounded-2xl border border-ink-line bg-ink-card/60 p-6 card-lift">
                  <span className="font-display text-sm font-bold text-gold/60">{w.n}</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-cream">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Program ─────────────────────────────────────── */}
      <section id="programme" className="py-20 lg:py-28 bg-ink-soft/50 scroll-mt-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Déroulement de la journée" title="Le programme, heure par heure" subtitle="08h00 – 18h30 · Cotonou, samedi 26 septembre 2026." />
          <Reveal>
            <div className="mt-14 overflow-hidden rounded-3xl border border-ink-line">
              {PROGRAM.map((p, i) => (
                <div key={i} className={`flex items-center gap-6 px-6 py-4 ${i % 2 === 0 ? "bg-ink-card/80" : "bg-ink-card/40"}`}>
                  <span className="w-16 shrink-0 font-display text-sm font-bold text-gold">{p.time}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-cream">{p.title}</p>
                    <p className="text-xs text-mist">{p.host}</p>
                  </div>
                  {i === PROGRAM.length - 1 && (
                    <span className="hidden sm:inline-flex rounded-full bg-gold/10 px-3 py-1 text-[10px] font-bold text-gold">Soirée prophétique</span>
                  )}
                </div>
              ))}
              <div className="border-t border-ink-line bg-gold/5 px-6 py-5 text-center">
                <p className="text-sm text-mist"><strong className="text-gold">14 autres temps forts</strong> vous attendent, de la prière d'intercession au grand moment prophétique du soir.</p>
                <a href="#inscription" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-gold transition hover:text-gold-soft">M'inscrire pour voir le programme complet →</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Speakers ────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Ils enseigneront" title="Cinq voix, un même appel" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SPEAKERS.map((s, i) => (
              <Reveal key={s.name} delay={i * 80}>
                <div className="flex flex-col items-center rounded-2xl border border-ink-line bg-ink-card/60 p-8 text-center card-lift">
                  <span className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-gold to-amber-700 font-display text-2xl font-black text-ink">
                    {s.initials}
                  </span>
                  <h3 className="mt-5 font-display text-base font-bold text-cream">{s.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-mist">{s.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Partners / Support ──────────────────────────── */}
      <section className="py-20 lg:py-28 bg-ink-soft/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Portée par" title="Deux églises, une même jeunesse"
            subtitle="Un rassemblement en synergie, au service de la jeunesse." />
          <div className="mt-14 grid gap-6 sm:grid-cols-3 max-w-4xl mx-auto">
            {PARTNERS.map((p, i) => (
              <Reveal key={p.name} delay={i * 100}>
                <div className="flex flex-col items-center rounded-2xl border border-ink-line bg-ink-card/60 p-8 text-center card-lift">
                  <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-gold/40 font-display text-lg font-black text-gold">{p.logo}</span>
                  <h3 className="mt-4 font-display text-base font-bold text-cream">{p.name}</h3>
                  <p className="mt-1 text-xs text-mist">{p.role}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-16 grid gap-8 lg:grid-cols-2 max-w-4xl mx-auto">
              <div className="rounded-3xl border border-ink-line bg-ink-card/60 p-8">
                <h3 className="font-display text-xl font-bold text-cream">Devenir bénévole</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">Accueil, logistique, louange, intercession : chaque équipe se prépare avant le 26 septembre.</p>
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-gold-soft">Je m'inscris →</a>
              </div>
              <div className="rounded-3xl border border-gold/25 bg-gold/5 p-8">
                <h3 className="font-display text-xl font-bold text-gold">Soutenir le projet</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">Réunir plusieurs centaines de jeunes a un coût réel : transport, sonorisation, sécurité et restauration. Chaque contribution compte.</p>
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">Contribuer au projet →</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}