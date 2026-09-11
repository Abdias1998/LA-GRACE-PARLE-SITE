"use client";

import { useState } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { GALLERY, GALLERY_CATEGORIES, type GalleryItem } from "@/data/gallery";

type Lightbox = { index: number; list: GalleryItem[] } | null;

export default function GaleriePage() {
  const [category, setCategory] = useState("all");
  const [lightbox, setLightbox] = useState<Lightbox>(null);

  const filtered = category === "all" ? GALLERY : GALLERY.filter((g) => g.category === category);

  function openLightbox(index: number) {
    setLightbox({ index, list: filtered });
  }
  function move(dir: 1 | -1) {
    setLightbox((lb) => {
      if (!lb) return lb;
      const max = lb.list.length - 1;
      return { index: (lb.index + dir + max + 1) % (max + 1), list: lb.list };
    });
  }

  return (
    <>
      <PageHero
        title="Notre Galerie"
        eyebrow="En images"
        image="/images/gallery/culte-assemblee.jpg"
        crumb={{ href: "#top", label: "Galerie" }}
      >
        <p className="text-mist">Revivez les plus beaux moments de La Grâce Parle : cultes, brigades de prière, concerts et actions de la Fondation.</p>
      </PageHero>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 pb-8 border-b border-ink-line">
            {GALLERY_CATEGORIES.map((c) => (
              <button key={c.key} onClick={() => setCategory(c.key)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${category === c.key ? "border-gold bg-gold text-ink" : "border-ink-line text-cream hover:border-gold/50"}`}>
                {c.label} ({c.count})
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => (
              <button key={`${item.src}-${i}`} onClick={() => openLightbox(i)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-ink-line text-left">
                <img src={item.src} alt={item.alt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-gold">{item.category}</span>
                  <p className="mt-1 text-sm font-medium text-cream">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Facebook CTA */}
          <div className="mt-14 rounded-3xl border border-ink-line bg-ink-card/60 p-8 text-center">
            <h2 className="font-display text-xl font-bold text-cream">Tous nos albums sur Facebook</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-mist">Retrouvez l'intégralité de nos photos, semaine après semaine, sur la page officielle.</p>
            <a href="https://www.facebook.com/profile.php?id=61572770374702" target="_blank" rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-gold-soft">
              Voir la page Facebook →
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4">
          <button onClick={() => setLightbox(null)} aria-label="Fermer"
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-ink-line text-2xl text-cream transition hover:border-gold hover:text-gold">×</button>
          <button onClick={() => move(-1)} aria-label="Précédent"
            className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-ink-line text-cream transition hover:border-gold hover:text-gold sm:left-8">←</button>
          <button onClick={() => move(1)} aria-label="Suivant"
            className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-ink-line text-cream transition hover:border-gold hover:text-gold sm:right-8">→</button>
          <figure className="max-h-[80vh] overflow-hidden rounded-2xl">
            <img src={lightbox.list[lightbox.index].src} alt={lightbox.list[lightbox.index].alt}
              className="max-h-[70vh] w-auto object-contain" />
            <figcaption className="mt-3 text-center">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gold">{lightbox.list[lightbox.index].category}</span>
              <p className="mt-1 text-sm text-cream">{lightbox.list[lightbox.index].caption}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}