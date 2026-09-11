"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { MINISTRIES } from "@/data/ministries";
import { site } from "@/data/site";

const STEPS = [
  { n: "1", title: "Première visite", text: "Venez comme vous êtes, au culte du dimanche à 08h00. Aucune inscription requise, juste votre présence." },
  { n: "2", title: "Accueil personnalisé", text: "Notre équipe vous rencontre, répond à vos questions et vous présente la famille." },
  { n: "3", title: "Trouver votre place", text: "Un accompagnement pour découvrir vos dons et rejoindre un domaine de service qui vous ressemble." },
  { n: "4", title: "Membre engagé", text: "Formation, baptême et vie de famille spirituelle : grandissez et portez du fruit comme Roi-Prêtre." },
];

const FAQ = [
  { q: "Comment se passe une première visite ?", a: "Venez simplement au culte du dimanche à 08h00, pas besoin de vous inscrire. À votre arrivée, l'équipe d'accueil vous orientera et sera ravie de faire votre connaissance." },
  { q: "Faut-il être membre pour servir ?", a: "Non, vous pouvez commencer à servir même avant d'être membre formel. Les bénévoles ponctuels sont toujours bienvenus." },
  { q: "Je débute dans la faide, puis-je quand même rejoindre ?", a: "Bien sûr ! Nos ministères accueillent tous les niveaux de foi. L'important est le désir de grandir." },
  { q: "Comment devenir membre ?", a: "Passez par la page de formulaire ci-dessous, participez aux temps de formation, et un responsable vous accompagnera." },
  { q: "Puis-je aider ponctuellement ?", a: "Oui, les bénévoles ponctuels sont précieux pour les événements spéciaux et les projets." },
];

export default function NousRejoindrePage() {
  const [selectedMinistry, setSelectedMinistry] = useState("");
  const [formStep, setFormStep] = useState<"form" | "sent">("form");
  const [formData, setFormData] = useState({
    purpose: "",
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
    consent: false,
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Bonjour, je souhaite ${formData.purpose || "rejoindre un ministère"} - Domaine: ${selectedMinistry || "Non précisé"}\nNom: ${formData.firstName} ${formData.phone}\nEmail: ${formData.email}\nMessage: ${formData.message}`
    );
    window.open(`https://wa.me/${site.whatsapp}?text=${msg}`, "_blank");
    setFormStep("sent");
  }

  return (
    <>
      <PageHero
        title="Trouvez votre place"
        eyebrow="Nous rejoindre"
        image="/images/ban-nous-rejoindre.jpg"
        crumb={{ href: "#top", label: "Nous rejoindre" }}
      >
        <p className="text-mist italic">« Comme nous avons plusieurs membres dans un seul corps… nous formons un seul corps en Christ. » · Romains 12:4-5</p>
      </PageHero>

      {/* ── Parcours ────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Votre parcours" title="De la première visite à la famille" subtitle="Rejoindre La Grâce Parle, c'est un chemin simple et accompagné." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 100}>
                <div className="relative rounded-2xl border border-ink-line bg-ink-card/60 p-6 card-lift">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 font-display text-sm font-bold text-gold">{s.n}</span>
                  <h3 className="mt-4 font-display text-lg font-bold text-cream">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{s.text}</p>
                  {i < STEPS.length - 1 && (
                    <span className="absolute right-0 top-1/2 hidden h-px w-8 -translate-y-1/2 bg-ink-line lg:block" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Formulaire ──────────────────────────────────── */}
      <section id="servir" className="py-20 lg:py-28 bg-ink-soft/50 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Servir" title="Rejoignez un domaine" subtitle="Choisissez un domaine à gauche, puis laissez-nous vos coordonnées." />
          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            {/* Domain selector */}
            <Reveal>
              <div>
                <h3 className="font-display text-base font-semibold text-cream mb-4">Où aimeriez-vous servir ?</h3>
                <div className="space-y-2">
                  {MINISTRIES.map((m) => (
                    <button
                      key={m.slug}
                      type="button"
                      onClick={() => setSelectedMinistry(m.name)}
                      className={`w-full text-left rounded-xl border px-4 py-3.5 transition ${
                        selectedMinistry === m.name
                          ? "border-gold bg-gold/10 text-gold"
                          : "border-ink-line bg-ink-card/60 text-cream hover:border-gold/50"
                      }`}
                    >
                      <p className="text-sm font-semibold">{m.name}</p>
                      <p className="text-xs text-mist mt-0.5">{m.short}</p>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedMinistry("Je ne sais pas encore")}
                    className={`w-full text-left rounded-xl border px-4 py-3.5 transition ${
                      selectedMinistry === "Je ne sais pas encore"
                        ? "border-gold bg-gold/10 text-gold"
                        : "border-ink-line bg-ink-card/60 text-cream hover:border-gold/50"
                    }`}
                  >
                    <p className="text-sm font-semibold">Je ne sais pas encore</p>
                    <p className="text-xs text-mist mt-0.5">Aidez-moi à découvrir mes dons</p>
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal delay={150}>
              {formStep === "sent" ? (
                <div className="rounded-2xl border border-gold/30 bg-ink-card/60 p-10 text-center">
                  <span className="grid mx-auto h-16 w-16 place-items-center rounded-full bg-gold/15 text-gold text-2xl">✓</span>
                  <h3 className="mt-4 font-display text-xl font-bold text-cream">Merci pour votre demande !</h3>
                  <p className="mt-2 text-sm text-mist">Un responsable vous recontactera personnellement via WhatsApp.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="rounded-2xl border border-ink-line bg-ink-card/60 p-8 space-y-5" id="formulaire">
                  <div>
                    <h3 className="font-display text-base font-semibold text-cream">Je souhaite</h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {["Rejoindre un ministère", "Bénévolat ponctuel", "Devenir membre", "Première visite"].map((p) => (
                        <button key={p} type="button" onClick={() => setFormData({ ...formData, purpose: p })}
                          className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${formData.purpose === p ? "border-gold bg-gold text-ink" : "border-ink-line text-cream hover:border-gold/50"}`}>
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-medium text-mist">Prénom *</label>
                      <input required value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-mist">Nom (facultatif)</label>
                      <input value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-mist">Téléphone / WhatsApp *</label>
                    <input required type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-mist">Email (facultatif)</label>
                    <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-mist">Un mot pour nous (facultatif)</label>
                    <textarea rows={3} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-ink-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-mist/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold resize-none" />
                  </div>
                  <label className="flex items-start gap-3">
                    <input type="checkbox" required checked={formData.consent} onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-1 h-4 w-4 rounded border-ink-line accent-gold" />
                    <span className="text-xs text-mist leading-relaxed">
                      J'accepte de recevoir les <strong>nouvelles et invitations</strong> de La Grâce Parle par SMS, WhatsApp ou e-mail.
                    </span>
                  </label>
                  <button type="submit" className="w-full rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft">
                    Envoyer ma demande →
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Questions fréquentes" title="Vous vous posez des questions ?" />
          <div className="mt-14"><Accordion faqs={FAQ} /></div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────── */}
      <section className="py-16 bg-ink-soft/50 border-t border-ink-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <blockquote className="font-display text-xl font-bold text-cream sm:text-2xl">
              « Vous êtes le corps de Christ, et vous êtes ses membres, chacun pour sa part. »
            </blockquote>
            <p className="mt-3 text-sm text-mist">1 Corinthiens 12:27</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="#servir" className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft">Rejoindre un domaine →</Link>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 px-7 py-3.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">Nous contacter</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}