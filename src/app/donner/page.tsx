"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { site } from "@/data/site";

const AMOUNTS = [1000, 2000, 5000, 10000, 25000, 50000];
const AFFECTATIONS = ["Dîme", "Offrande", "Construction", "Mission", "Là où le besoin est le plus grand"];

const WHY = [
  { title: "Gagner des âmes", text: "Évangélisation, campagnes et discipulat : chaque don porte l'Évangile plus loin." },
  { title: "Servir la communauté", text: "Actions sociales et soutien aux plus démunis : incarner la compassion de Christ." },
  { title: "Bâtir la Fondation", text: "Le centre, les équipements et les projets qui font grandir l'impact de La Grâce Parle." },
];

const STEPS = [
  { n: "1", title: "Choisissez", text: "Fréquence, montant et affectation dans le panneau." },
  { n: "2", title: "Envoyez", text: "Un message WhatsApp pré-rempli s'ouvre, prêt à partir." },
  { n: "3", title: "Confirmez", text: "Un responsable vous guide pour finaliser (Mobile Money / virement)." },
];

const PAYMENT = [
  { name: "MTN Mobile Money", desc: "Mobile Money · MTN Bénin", phone: "+229 97 96 38 96", icon: "/images/payments/mixx.svg", alt: "MTN MoMo" },
  { name: "Moov Money", desc: "Mobile Money · Moov Africa Bénin", phone: "+229 50 50 50 11", icon: "/images/payments/flooz.svg", alt: "Moov Flooz" },
  { name: "Carte bancaire", desc: "Visa & Mastercard", phone: "Paiement via carte en ligne", icon: "/images/payments/visa.svg", alt: "Carte bancaire" },
  { name: "Virement bancaire", desc: "Pour les dons importants & projets", phone: "Contactez-nous pour le RIB", icon: "/images/payments/virement.svg", alt: "Virement" },
];

const GIVE_TYPES = [
  { n: "1", title: "Dîme", text: "Honorer Dieu avec la dîme de vos revenus, comme un acte d'adoration et d'obéissance.", verse: "Malachie 3:10" },
  { n: "2", title: "Offrande", text: "Semer librement, selon ce que votre cœur a décidé, pour soutenir le culte et la vie de l'Église." },
  { n: "3", title: "Projet de construction", text: "Participer à l'édification du Centre La Grâce Parle : un lieu d'accueil, de formation et de culte." },
  { n: "4", title: "Mission", text: "Soutenir l'évangélisation et les actions sociales qui étendent le Royaume au-delà de nos murs." },
];

const FAQ = [
  { q: "Quels moyens de paiement puis-je utiliser ?", a: "Vous pouvez donner par Mobile Money (Mixx by Yas, Flooz / Moov Money) ou par virement bancaire. Le paiement en ligne sécurisé par carte sera bientôt intégré." },
  { q: "Mes informations sont-elles en sécurité ?", a: "Aucune donnée sensible n'est stockée sur notre site. Les transactions Mobile Money sont sécurisées par les opérateurs." },
  { q: "Puis-je faire un don régulier ?", a: "Oui, vous pouvez définir un don mensuel. Écrivez-nous sur WhatsApp pour mettre en place un engagement régulier." },
  { q: "Vais-je recevoir un reçu ?", a: "Un reçu peut être généré sur demande. Précisez-le lors de votre don." },
  { q: "Comment choisir l'affectation ?", a: "Choisissez l'option qui correspond le mieux à votre cœur : dîme, offrande, construction ou mission." },
];

export default function DonnerPage() {
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [affectation, setAffectation] = useState("Offrande");
  const [amount, setAmount] = useState(5000);
  const [customAmount, setCustomAmount] = useState("");
  const [showCustom, setShowCustom] = useState(false);

  const finalAmount = showCustom ? (parseInt(customAmount) || 0) : amount;

  function handleDonate() {
    const a = showCustom ? customAmount : String(amount);
    const freq = frequency === "monthly" ? "mensuel" : "ponctuel";
    const msg = encodeURIComponent(
      `Bonjour, je souhaite faire un don de ${a} FCFA (${freq})\nAffectation : ${affectation}\nMerci de me guider pour finaliser.`
    );
    window.open(`https://wa.me/${site.whatsapp}?text=${msg}`, "_blank");
  }

  return (
    <>
      <PageHero
        title="Semez pour la Gloire de Dieu"
        eyebrow="Donner"
        image="/images/ban-donner.jpg"
        crumb={{ href: "#top", label: "Donner" }}
      >
        <p className="text-mist italic">
          « Que chacun donne comme il l'a résolu en son cœur, non avec tristesse ou par contrainte, car Dieu aime celui qui donne avec joie. » · 2 Corinthiens 9:7
        </p>
      </PageHero>

      {/* ── Why ─────────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Pourquoi donner" title="Votre générosité change des vies" />
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 100}>
                <div className="rounded-2xl border border-ink-line bg-ink-card/60 p-6 text-center card-lift">
                  <h3 className="font-display text-lg font-bold text-cream">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Donation Form ────────────────────────────────── */}
      <section id="faire-un-don" className="py-20 lg:py-28 bg-ink-soft/50 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Faire un don" title="Semez en quelques secondes" subtitle="Paiement 100% sécurisé via Mobile Money ou virement." />
          <Reveal>
            <div className="mt-14 mx-auto max-w-2xl rounded-3xl border border-ink-line bg-ink-card/80 p-8 md:p-10">
              <div className="flex gap-2 mb-6">
                <button onClick={() => setFrequency("once")}
                  className={`flex-1 rounded-full py-2.5 text-sm font-semibold transition ${frequency === "once" ? "bg-gold text-ink" : "border border-ink-line text-cream hover:border-gold/50"}`}>
                  Don ponctuel
                </button>
                <button onClick={() => setFrequency("monthly")}
                  className={`flex-1 rounded-full py-2.5 text-sm font-semibold transition ${frequency === "monthly" ? "bg-gold text-ink" : "border border-ink-line text-cream hover:border-gold/50"}`}>
                  Engagement mensuel
                </button>
              </div>

              <div className="mb-6">
                <label className="text-xs font-medium text-mist">Affectation</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {AFFECTATIONS.map((a) => (
                    <button key={a} onClick={() => setAffectation(a)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${affectation === a ? "border-gold bg-gold text-ink" : "border-ink-line text-cream hover:border-gold/50"}`}>
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="text-xs font-medium text-mist">Montant (FCFA)</label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {AMOUNTS.map((a) => (
                    <button key={a} onClick={() => { setAmount(a); setShowCustom(false); }}
                      className={`rounded-xl border py-3 text-sm font-semibold transition ${!showCustom && amount === a ? "border-gold bg-gold text-ink" : "border-ink-line text-cream hover:border-gold/50"}`}>
                      {a.toLocaleString("fr-FR")}
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <button type="button" onClick={() => setShowCustom(true)}
                    className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${showCustom ? "border-gold bg-gold text-ink" : "border-ink-line text-cream"}`}>
                    Autre :
                  </button>
                  {showCustom && (
                    <input type="number" placeholder="Montant" value={customAmount} onChange={(e) => setCustomAmount(e.target.value)}
                      className="flex-1 rounded-xl border border-gold bg-ink px-4 py-2.5 text-sm text-cream focus:outline-none focus:ring-1 focus:ring-gold" autoFocus />
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-gold/20 bg-gold/5 p-4 text-center mb-6">
                <p className="text-xs text-mist">Votre don</p>
                <p className="mt-1 font-display text-3xl font-black gold-text">{finalAmount.toLocaleString("fr-FR")} <span className="text-sm font-normal">FCFA</span></p>
                <p className="mt-1 text-xs text-mist">{affectation}</p>
              </div>

              <button onClick={handleDonate}
                className="w-full rounded-full bg-gold py-4 text-sm font-bold text-ink transition hover:bg-gold-soft">
                Donner maintenant →
              </button>
              <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-mist/70">
                <span>Aucune donnée stockée</span>
                <span>·</span>
                <span>Reçu sur demande</span>
                <span>·</span>
                <span>Confirmé via WhatsApp</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Payment Methods ──────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Moyens de paiement" title="Simple, rapide et sécurisé" />
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="space-y-6">
                {STEPS.map((s) => (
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
            <Reveal delay={150}>
              <div className="space-y-4">
                {PAYMENT.map((p) => (
                  <div key={p.name} className="flex items-center gap-4 rounded-xl border border-ink-line bg-ink-card/60 px-5 py-4">
                    <img src={p.icon} alt={p.alt} className="h-7 w-auto shrink-0 object-contain" />
                    <div>
                      <h4 className="font-display text-sm font-bold text-cream">{p.name}</h4>
                      <p className="text-xs text-mist">{p.desc}</p>
                      <p className="mt-1 text-xs text-gold font-medium">{p.phone}</p>
                    </div>
                  </div>
                ))}
                <p className="text-[11px] text-mist/60 mt-2">✱ Précisez toujours l'objet de votre don.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Give Types ──────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-ink-soft/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Où va votre don" title="Quatre manières de semer" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {GIVE_TYPES.map((g, i) => (
              <Reveal key={g.n} delay={i * 100}>
                <div className="rounded-2xl border border-ink-line bg-ink-card/60 p-6 card-lift">
                  <span className="font-display text-sm font-bold text-gold/60">{g.n}</span>
                  <h3 className="mt-2 font-display text-xl font-bold text-cream">{g.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{g.text}</p>
                  {g.verse ? <p className="mt-3 text-xs font-medium text-gold/80">{g.verse}</p> : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Questions fréquentes" title="Tout savoir sur les dons" />
          <div className="mt-14"><Accordion faqs={FAQ} /></div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────── */}
      <section className="py-16 bg-ink-soft/50 border-t border-ink-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <blockquote className="font-display text-xl font-bold text-cream">Merci pour votre générosité</blockquote>
            <p className="mt-2 text-sm text-mist italic">« Il y a plus de bonheur à donner qu'à recevoir. » · Actes 20:35</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="#faire-un-don" className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft">Faire un don →</Link>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-gold/30 px-7 py-3.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">Nous contacter</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}