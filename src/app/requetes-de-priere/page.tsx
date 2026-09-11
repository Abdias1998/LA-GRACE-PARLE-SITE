"use client";

import { useState, type FormEvent } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

const TOPICS = [
  { name: "Guérison", icon: "🕊️", desc: "Pour une maladie, une fatigue ou un besoin de guérison du corps." },
  { name: "Famille", icon: "🏠", desc: "Pour votre foyer, vos enfants et l'harmonie familiale." },
  { name: "Finances", icon: "💰", desc: "Pour un besoin financier, un emploi ou un projet." },
  { name: "Protection", icon: "🛡️", desc: "Pour la protection et la couverture divine sur votre vie." },
  { name: "Direction", icon: "🧭", desc: "Pour une décision, un choix ou une orientation importante." },
  { name: "Persévérance", icon: "🔥", desc: "Pour la foi, la force et le courage de continuer." },
];

export default function RequetesDePrierePage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", topic: "", detail: "", urgent: false });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = form.topic ? `\nSujet : ${form.topic}` : "";
    const urgent = form.urgent ? "\n⌛ Requête URGENTE" : "";
    const msg = encodeURIComponent(
      `Requête de prière :\nNom : ${form.name}\nTéléphone : ${form.phone}${subject}${urgent}\n\n${form.detail}`
    );
    window.open(`https://wa.me/${site.whatsapp}?text=${msg}`, "_blank");
    setSent(true);
  }

  return (
    <>
      <PageHero title="Envoyer une requête de prière" eyebrow="Prière" crumb={{ href: "/", label: "Requêtes de prière" }}>
        <p className="text-mist">Déposez vos besoins devant Dieu. Notre équipe de prière vous accompagne avec foi et discrétion.</p>
      </PageHero>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Nous prions avec vous"
            title="Partagez votre besoin"
            subtitle="Votre requête est confidentielle et sera portée par notre équipe de prière ainsi qu'aux brigades de prière."
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <div className="rounded-3xl border border-ink-line bg-ink-card/60 p-8">
                {sent ? (
                  <div className="rounded-2xl border border-gold/30 bg-ink-card/60 p-10 text-center">
                    <span className="grid mx-auto h-16 w-16 place-items-center rounded-full bg-gold/15 text-2xl text-gold">✓</span>
                    <h3 className="mt-4 font-display text-xl font-bold text-cream">Requête envoyée !</h3>
                    <p className="mt-2 text-sm text-mist">Votre message WhatsApp s'est ouvert. Nous prions pour vous.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="text-xs font-medium text-mist">Nom *</label>
                        <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-mist">Téléphone (WhatsApp) *</label>
                        <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-mist">Sujet</label>
                      <select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream focus:border-gold focus:outline-none">
                        <option value="">Choisissez un sujet…</option>
                        {TOPICS.map((t) => <option key={t.name} className="bg-ink-soft">{t.icon} {t.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-mist">Votre requête *</label>
                      <textarea required rows={5} value={form.detail} onChange={(e) => setForm({ ...form, detail: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold resize-none" />
                    </div>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" checked={form.urgent} onChange={(e) => setForm({ ...form, urgent: e.target.checked })}
                        className="h-4 w-4 rounded accent-gold" />
                      <span className="text-xs text-mist">C'est une requête urgente</span>
                    </label>
                    <button type="submit" className="w-full rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft">
                      Envoyer ma requête →
                    </button>
                    <p className="text-center text-xs text-mist">Confidentialité garantie · Votre requête est reçue via WhatsApp.</p>
                  </form>
                )}
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="grid gap-4 sm:grid-cols-2">
                {TOPICS.map((t) => (
                  <div key={t.name} className="rounded-2xl border border-ink-line bg-ink-card/60 p-5 text-center card-lift">
                    <span className="text-2xl">{t.icon}</span>
                    <h3 className="mt-2 font-display text-sm font-bold text-cream">{t.name}</h3>
                    <p className="mt-1 text-xs text-mist">{t.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}