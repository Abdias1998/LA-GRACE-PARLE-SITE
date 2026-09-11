"use client";

import { useState, type FormEvent } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { site } from "@/data/site";

const SUBJECTS = ["Demande d'information", "Première visite", "Demande de prière", "Demande de rendez-vous", "Devenir membre", "Autre"];

const SOCIALS = [
  { name: "Facebook", href: site.socials.facebook },
  { name: "YouTube", href: site.socials.youtube },
  { name: "TikTok", href: site.socials.tiktok },
  { name: "Instagram", href: site.socials.instagram },
  { name: "WhatsApp", href: `https://wa.me/${site.whatsapp}` },
  { name: "Radio en direct", href: site.socials.radio },
];

const FAQ = [
  { q: "Où se situe la Fondation ?", a: "Le Centre La Grâce Parle se trouve à Jéricho, face Santé pour tous, à Cotonou, Bénin." },
  { q: "Quels sont les horaires ?", a: "Dimanche à 08h00, Mardi et Vendredi à 18h30 (Brigades de prière)." },
  { q: "Comment faire une demande de prière ?", a: "Remplissez le formulaire ci-dessus, envoyez-nous un message sur WhatsApp au +229 97 96 38 96 ou écrivez à contact@lagraceparle.org." },
  { q: "Puis-je vous suivre en ligne ?", a: "Oui ! Rejoignez-nous sur Facebook, YouTube, TikTok et Instagram. Écoutez aussi notre radio en direct sur zeno.fm." },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [data, setData] = useState({ name: "", email: "", phone: "", subject: "Demande d'information", message: "" });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Bonjour, sujet : ${data.subject}\nNom : ${data.name}\nEmail : ${data.email}\nTéléphone : ${data.phone}\n\n${data.message}`
    );
    window.open(`https://wa.me/${site.whatsapp}?text=${msg}`, "_blank");
    setSent(true);
  }

  return (
    <>
      <PageHero
        title="Parlons ensemble"
        eyebrow="Contact"
        crumb={{ href: "#top", label: "Contact" }}
      >
        <p className="text-mist">Une question, une demande de prière, l'envie de nous rendre visite ? Nous serions ravis d'échanger avec vous.</p>
      </PageHero>

      {/* ── Contact Grid ────────────────────────────────── */}
      <section id="nous-contacter" className="py-20 lg:py-28 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Nos coordonnées" title="Écrivez-nous" />
          <Reveal>
            <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-3">
              <a href={`mailto:${site.email}`} className="rounded-2xl border border-ink-line bg-ink-card/60 p-6 text-center card-lift transition hover:border-gold/50">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gold/15">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 text-gold" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-cream">Email</h3>
                <p className="mt-1 text-sm text-mist break-all">{site.email}</p>
              </a>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="rounded-2xl border border-ink-line bg-ink-card/60 p-6 text-center card-lift transition hover:border-gold/50">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gold/15">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 text-gold" fill="currentColor"><path d="M12.04 2a9.9 9.9 0 0 0-8.51 14.92L2 22l5.25-1.51A9.9 9.9 0 1 0 12.04 2zm5.86 14.09c-.25.7-1.45 1.34-2.02 1.43-.51.08-1.18.11-1.9-.12a16.44 16.44 0 0 1-1.69-.63c-2.98-1.29-4.92-4.31-5.07-4.51-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.05-2.48c.27-.3.6-.37.8-.37s.4.01.57.01c.19.01.43-.07.66.5.25.6.83 2.07.9 2.22.07.15.12.33.02.53-.09.2-.14.32-.28.5-.14.17-.3.39-.42.52-.14.14-.29.3-.13.58.17.28.74 1.22 1.59 1.98 1.09.98 2.01 1.28 2.3 1.43.28.15.45.12.61-.07.17-.2.71-.82.9-1.1.19-.28.37-.23.62-.14.25.1 1.59.75 1.87.89.27.14.45.2.52.32.07.11.07.66-.19 1.37z"/></svg>
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-cream">Téléphone / WhatsApp</h3>
                <p className="mt-1 text-sm text-mist">{site.phone1}</p>
              </a>
              <a href={`https://www.google.com/maps/search/${encodeURIComponent("Jéricho Santé pour tous Cotonou Bénin")}`} target="_blank" rel="noreferrer" className="rounded-2xl border border-ink-line bg-ink-card/60 p-6 text-center card-lift transition hover:border-gold/50">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gold/15">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 text-gold" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-cream">Localisation</h3>
                <p className="mt-1 text-sm text-mist">{site.address}</p>
              </a>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-8 text-center text-xs text-mist">Horaires : Dimanche 08h00 · Mardi &amp; Vendredi 18h30 (Brigade de prière)</p>
          </Reveal>

          {/* Form */}
          <div className="mx-auto mt-12 max-w-2xl">
            {sent ? (
              <div className="rounded-2xl border border-gold/30 bg-ink-card/60 p-10 text-center">
                <span className="grid mx-auto h-16 w-16 place-items-center rounded-full bg-gold/15 text-2xl text-gold">✓</span>
                <h3 className="mt-4 font-display text-xl font-bold text-cream">Message envoyé !</h3>
                <p className="mt-2 text-sm text-mist">Nous vous répondrons rapidement. En attendant, rejoignez-nous sur WhatsApp.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="rounded-3xl border border-ink-line bg-ink-card/60 p-8 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium text-mist">Nom complet *</label>
                    <input required value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-mist">Email *</label>
                    <input required type="email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium text-mist">Téléphone</label>
                    <input type="tel" value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-mist">Sujet</label>
                    <select value={data.subject} onChange={(e) => setData({ ...data, subject: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream focus:border-gold focus:outline-none">
                      {SUBJECTS.map((s) => <option key={s} className="bg-ink-soft">{s}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-mist">Message *</label>
                  <textarea required rows={5} value={data.message} onChange={(e) => setData({ ...data, message: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold resize-none" />
                </div>
                <label className="flex items-start gap-3">
                  <input type="checkbox" required className="mt-1 h-4 w-4 rounded accent-gold" />
                  <span className="text-xs text-mist">J'accepte de recevoir les <strong className="text-cream">nouvelles et invitations</strong> par SMS, WhatsApp ou e-mail.</span>
                </label>
                <button type="submit" className="w-full rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft">
                  Envoyer le message →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── Map ─────────────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-ink-soft/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Nous trouver" title="Localisation" />
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-ink-line">
                <iframe
                  title="Carte de la Fondation La Grâce Parle"
                  src="https://www.google.com/maps?q=J%C3%A9richo%20Cotonou%20B%C3%A9nin&output=embed"
                  className="h-[320px] w-full grayscale contrast-125"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-ink-line bg-ink-card/60 p-8">
                <div>
                  <h3 className="font-display text-xl font-bold text-cream">Discutons sur WhatsApp</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">
                    Le moyen le plus rapide de nous joindre. Écrivez-nous au {site.phone1}, ou écoutez notre radio en ligne pour ne rien manquer.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-gold-soft">Ouvrir WhatsApp</a>
                  <a href={site.socials.radio} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-6 py-3 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">Écouter la radio</a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Socials */}
          <Reveal delay={200}>
            <div className="mt-12 rounded-3xl border border-ink-line bg-ink-card/60 p-8">
              <h3 className="font-display text-xl font-bold text-cream">Suivez-nous</h3>
              <p className="mt-2 text-sm text-mist">Nos actions, actualités et moment forts de la Fondation au quotidien.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {SOCIALS.map((s) => (
                  <a key={s.name} href={s.href} target="_blank" rel="noreferrer"
                    className="rounded-full border border-ink-line px-5 py-2.5 text-sm font-semibold text-cream transition hover:border-gold hover:text-gold">{s.name}</a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="FAQ" title="Avant de venir" />
          <div className="mt-14"><Accordion faqs={FAQ} /></div>
        </div>
      </section>
    </>
  );
}