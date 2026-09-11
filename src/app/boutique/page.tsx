"use client";

import { useState } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

type Product = {
  id: string;
  name: string;
  category: "T-shirts" | "Gourdes" | "Agendas" | "Accessoires";
  desc: string;
  price: number;
  image: string;
  badge?: string;
};

const PRODUCTS: Product[] = [
  { id: "tshirt-royal", name: "T-shirt « Roi-Prêtre »", category: "T-shirts", desc: "T-shirt premium en coton bio, coupe moderne.", price: 5000, image: "/images/products/tshirt.svg", badge: "Nouveau" },
  { id: "tshirt-gloire", name: "T-shirt « Pour Sa Gloire »", category: "T-shirts", desc: "T-shirt sport oversize pour homme et femme.", price: 5000, image: "/images/products/tshirt-2.svg" },
  { id: "gourde-cite", name: "Gourde inox « La Grâce Parle »", category: "Gourdes", desc: "Gourde isotherme 500ml, gravée au laser.", price: 4500, image: "/images/products/gourde.svg" },
  { id: "gourde-grace", name: "Gourde « Grâce »", category: "Gourdes", desc: "Gourde 750ml idéale pour les événements.", price: 5000, image: "/images/products/gourde-2.svg" },
  { id: "agenda-2027", name: "Agenda « Mandat Royal » 2027", category: "Agendas", desc: "Agenda de poche avec versets du jour.", price: 4000, image: "/images/products/agenda.svg", badge: "Précommande" },
  { id: "agenda-roi", name: "Carnet « Roi & Prêtre »", category: "Agendas", desc: "Carnet de notes relié avec marque-page doré.", price: 3500, image: "/images/products/carnet.svg" },
  { id: "sac-cite", name: "Sac de La Grâce Parle", category: "Accessoires", desc: "Tote-bag en toile écrue, sérigraphié.", price: 3000, image: "/images/products/tote.svg" },
  { id: "cap-blessing", name: "Casquette « Blessed »", category: "Accessoires", desc: "Casquette ajustable brodée.", price: 3500, image: "/images/products/casquette.svg" },
];

const CATEGORIES = ["Tous", "T-shirts", "Gourdes", "Agendas", "Accessoires"] as const;

const formatPrice = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;

export default function BoutiquePage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Tous");
  const [cart, setCart] = useState<Record<string, number>>({});

  const filtered = category === "Tous" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = PRODUCTS.find((x) => x.id === id);
    return p ? sum + p.price * qty : sum;
  }, 0);

  function addToCart(id: string) {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  }
  function removeFromCart(id: string) {
    setCart((c) => {
      const next = { ...c };
      if (!next[id]) return c;
      next[id] -= 1;
      if (next[id] <= 0) delete next[id];
      return next;
    });
  }

  function order() {
    const lines = Object.entries(cart)
      .map(([id, qty]) => {
        const p = PRODUCTS.find((x) => x.id === id);
        return p ? `- ${p.name} × ${qty} = ${formatPrice(p.price * qty)}` : "";
      })
      .join("\n");
    const msg = encodeURIComponent(`Bonjour, je souhaite commander :\n${lines}\nTotal : ${formatPrice(cartTotal)}\n\nMerci de m'accompagner pour le paiement et la remise.`);
    window.open(`https://wa.me/${site.whatsapp}?text=${msg}`, "_blank");
  }

  return (
    <>
      <PageHero
        title="Portez la vision"
        eyebrow="Boutique"
        crumb={{ href: "#top", label: "Boutique" }}
      >
        <p className="text-mist">T-shirts d'événements, gourdes, agendas personnalisés et accessoires, pour vivre et partager l'identité de la Fondation au quotidien.</p>
      </PageHero>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Cart bar */}
          <Reveal>
            <div className="mb-10 flex items-center justify-between gap-4 rounded-2xl border border-ink-line bg-ink-card/60 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gold/15 text-gold">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-cream">Votre panier</p>
                  <p className="text-xs text-mist">{cartCount} article{cartCount > 1 ? "s" : ""} · {formatPrice(cartTotal)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {cartCount > 0 && (
                  <>
                    <div className="hidden sm:flex items-center gap-1">
                      {Object.entries(cart).map(([id, qty]) => {
                        const p = PRODUCTS.find((x) => x.id === id);
                        return p ? (
                          <div key={id} className="flex items-center gap-2 rounded-full border border-ink-line px-3 py-1.5">
                            <span className="text-xs text-cream">{p.name.split("«")[1]?.split("»")[0] || p.name}</span>
                            <button onClick={() => removeFromCart(id)} className="text-xs text-mist hover:text-error">−</button>
                            <span className="text-xs font-bold text-gold">{qty}</span>
                            <button onClick={() => addToCart(id)} className="text-xs text-mist hover:text-gold">+</button>
                          </div>
                        ) : null;
                      })}
                    </div>
                    <button onClick={order}
                      className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-gold-soft">
                      Commander ✓
                    </button>
                  </>
                )}
              </div>
            </div>
          </Reveal>

          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => setCategory(c)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${category === c ? "border-gold bg-gold text-ink" : "border-ink-line text-cream hover:border-gold/50"}`}>
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={i * 60}>
                <div className="flex flex-col overflow-hidden rounded-2xl border border-ink-line bg-ink-card/60 card-lift">
                  <div className="relative aspect-square overflow-hidden bg-ink">
                    <img src={p.image} alt={p.name} className="h-full w-full object-cover" loading="lazy" />
                    {p.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-gold px-2.5 py-1 text-[10px] font-bold text-ink">{p.badge}</span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-gold">{p.category}</span>
                    <h3 className="mt-1.5 font-display text-base font-bold text-cream">{p.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-mist">{p.desc}</p>
                    <div className="mt-4 flex items-center justify-between pt-4 border-t border-ink-line">
                      <span className="font-display text-sm font-bold text-gold">{formatPrice(p.price)}</span>
                      <button onClick={() => addToCart(p.id)}
                        className="rounded-full border border-gold/40 px-4 py-2 text-xs font-semibold text-gold transition hover:bg-gold hover:text-ink">
                        Ajouter
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Info */}
          <Reveal>
            <div className="mt-14 grid gap-4 sm:grid-cols-3">
              {[
                { icon: "🏠", title: "Retrait sur place", text: "Récupérez votre commande au Centre La Grâce Parle, après un culte." },
                { icon: "🛵", title: "Livraison à Cotonou", text: "Livraison possible dans Cotonou et ses environs." },
                { icon: "💳", title: "Paiement simple", text: "Mobile Money (Mixx by Yas, Flooz) ou espèces sur place." },
              ].map((b) => (
                <div key={b.title} className="rounded-2xl border border-ink-line bg-ink-card/60 px-6 py-5 text-center">
                  <span className="text-2xl">{b.icon}</span>
                  <h3 className="mt-2 font-display text-sm font-bold text-cream">{b.title}</h3>
                  <p className="mt-1 text-xs text-mist">{b.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Question CTA */}
          <Reveal>
            <div className="mt-12 rounded-3xl border border-ink-line bg-ink-card/60 p-8 text-center">
              <SectionHeading eyebrow="Besoin d'aide" title="Une question sur un article ?" subtitle="Tailles, disponibilités, personnalisation… écrivez-nous, nous vous répondons avec plaisir." />
              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:justify-center">
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft">Nous écrire sur WhatsApp</a>
                <a href="/contact" className="inline-flex items-center justify-center rounded-full border border-gold/30 px-7 py-3.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">Nous contacter</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}