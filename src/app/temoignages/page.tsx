"use client";

import { useState, type FormEvent } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

type T = {
  text: string;
  name: string;
  context: string;
};

const SAMPLE: T[] = [
  { text: "Je rends grâce à Dieu pour avoir guéri ma maladie grave suite à un programme en direct (Brigade de prière), une véritable intervention divine qui a transformé ma vie.", name: "Édouard", context: "Guérison Miraculeuse" },
  { text: "La restauration de ma famille, autrefois déchirée par les conflits, est un miracle qui me remplit de gratitude envers le Dieu de La Grâce Parle.", name: "Jean", context: "Famille Restaurée" },
  { text: "J'étais au bord de la faillite, mais Dieu m'a donné une nouvelle opportunité qui a transformé ma situation financière, je suis reconnaissant au-delà des mots envers notre Seigneur Jésus-Christ.", name: "Yvette", context: "Nouvelle Opportunité" },
];

export default function TemoignagesPage() {
  const [list, setList] = useState<T[]>(SAMPLE);
  const [form, setForm] = useState({ text: "", name: "", anon: false, context: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const name = form.anon ? "Anonyme" : (form.name || "Anonyme");
    setList((prev) => [...prev, { text: form.text, name, context: form.context || "Témoignage récent" }]);
    setSent(true);
    setForm({ text: "", name: "", anon: false, context: "" });
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <>
      <PageHero
        title="La fidélité de Dieu"
        eyebrow="Témoignages"
        image="/images/ban-temoignages.jpg"
        crumb={{ href: "#top", label: "Témoignages" }}
      >
        <p className="text-mist italic">« Ils l'ont vaincu… à cause de la parole de leur témoignage. » · Apocalypse 12:11</p>
        <div className="mt-6">
          <a href="#partager" className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-gold-soft">
            Partager votre témoignage →
          </a>
        </div>
      </PageHero>

      {/* ── Testimonies ─────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Vies transformées" title="Ce que Dieu a fait" subtitle="Des histoires vraies de grâce, de guérison et de restauration au sein de la Fondation La Grâce Parle." />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {list.map((t, i) => (
              <Reveal key={i} delay={i * 100}>
                <figure className="flex h-full flex-col rounded-2xl border border-ink-line bg-ink-card/60 p-6 card-lift">
                  <span className="font-display text-4xl leading-none text-gold/40">"</span>
                  <blockquote className="flex-1 text-[15px] leading-relaxed text-cream/90">{t.text}</blockquote>
                  <figcaption className="mt-6 border-t border-ink-line pt-4">
                    <p className="font-display text-sm font-bold text-gold">{t.name}</p>
                    <p className="mt-0.5 text-xs text-mist">{t.context}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Submit form ─────────────────────────────────── */}
      <section id="partager" className="py-20 lg:py-28 bg-ink-soft/50 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="À votre tour" title="Rendez gloire à Dieu" />

          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
            {/* Steps */}
            <Reveal>
              <div className="space-y-6">
                {[
                  { n: "1", title: "Écrit ou audio", text: "Rédigez votre témoignage ci-dessous ou enregistrez votre voix sur WhatsApp." },
                  { n: "2", title: "Nom ou anonyme", text: "Vous choisissez d'afficher votre nom ou de rester « Anonyme »." },
                  { n: "3", title: "Relu avant publication", text: "Chaque témoignage est relu par l'équipe avant d'être publié." },
                ].map((s) => (
                  <div key={s.n} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15 font-display text-sm font-bold text-gold">{s.n}</span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-cream">{s.title}</h3>
                      <p className="mt-1 text-sm text-mist">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Form */}
            <Reveal delay={150}>
              <div className="rounded-3xl border border-ink-line bg-ink-card/60 p-8">
                {sent && (
                  <p className="mb-6 rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm font-medium text-gold">
                    ✓ Merci ! Votre témoignage sera publié après validation.
                  </p>
                )}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="text-xs font-medium text-mist">Votre témoignage *</label>
                    <textarea required rows={5} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold resize-none" />
                    <p className="mt-2 text-xs text-mist">Vous préférez raconter de vive voix ? Envoyez un vocal sur WhatsApp.</p>
                    <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Bonjour, je souhaite partager un témoignage audio.")}`} target="_blank" rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-2 rounded-full border border-ink-line px-5 py-2.5 text-sm font-semibold text-cream transition hover:border-gold hover:text-gold">
                      🎙️ WhatsApp
                    </a>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-medium text-mist">Votre nom *</label>
                      <input disabled={form.anon} required={!form.anon} value={form.anon ? "" : form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none disabled:opacity-50" />
                      <div className="mt-2">
                        <label className="flex items-center gap-2 text-xs text-mist">
                          <input type="checkbox" checked={form.anon} onChange={(e) => setForm({ ...form, anon: e.target.checked })}
                            className="rounded accent-gold" />
                          Rester anonyme
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-mist">Contexte (facultatif)</label>
                      <input value={form.context} onChange={(e) => setForm({ ...form, context: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none" />
                    </div>
                  </div>
                  <label className="flex items-start gap-3">
                    <input type="checkbox" required className="mt-1 h-4 w-4 rounded accent-gold" />
                    <span className="text-xs text-mist leading-relaxed">J'accepte que mon témoignage soit <strong className="text-cream">relu par l'équipe puis publié</strong> sur le site pour encourager d'autres personnes.</span>
                  </label>
                  <button type="submit" className="w-full rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft">
                    Envoyer mon témoignage →
                  </button>
                  <p className="text-center text-xs text-mist">Votre témoignage sera relu avant d'être publié.</p>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}