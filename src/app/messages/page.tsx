"use client";

import { useState } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { MESSAGES, MESSAGE_CATEGORIES, MESSAGE_SERIES, type Message } from "@/data/messages";

type SortKey = "recent" | "old" | "az";

function sortMessages(list: Message[], key: SortKey): Message[] {
  const copy = [...list];
  switch (key) {
    case "az":
      return copy.sort((a, b) => a.title.localeCompare(b.title, "fr"));
    case "old":
      return copy.reverse();
    default:
      return copy;
  }
}

const PAGE_SIZE = 4;

export default function MessagesPage() {
  const [category, setCategory] = useState("all");
  const [series, setSeries] = useState("all");
  const [sort, setSort] = useState<SortKey>("recent");
  const [page, setPage] = useState(1);

  const filtered = MESSAGES.filter((m) => {
    const okCat = category === "all" || m.categories.includes(category);
    const okSeries = series === "all" || m.series === series;
    return okCat && okSeries;
  });

  const sorted = sortMessages(filtered, sort);
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const paged = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <PageHero
        title="Nos Messages"
        eyebrow="Enseignements"
        image="/images/ban-messages.jpg"
        crumb={{ href: "#top", label: "Messages" }}
      >
        <p className="text-mist">Écoutez la Parole prêchée à La Grâce Parle, pour grandir dans la foi, où que vous soyez.</p>
      </PageHero>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap flex-col lg:flex-row lg:items-end gap-6 border-b border-ink-line pb-8">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-mist">Catégorie</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {MESSAGE_CATEGORIES.map((c) => (
                  <button key={c.key} onClick={() => { setCategory(c.key === "all" ? "all" : c.key); setPage(1); }}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${category === c.key ? "border-gold bg-gold text-ink" : "border-ink-line text-cream hover:border-gold/50"}`}>
                    {c.label}{c.key !== "all" ? ` (${c.count})` : ` (${MESSAGES.length})`}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-mist">Série</p>
              <select value={series} onChange={(e) => { setSeries(e.target.value); setPage(1); }}
                className="mt-3 rounded-full border border-ink-line bg-ink px-4 py-2 text-sm text-cream focus:border-gold focus:outline-none">
                {MESSAGE_SERIES.map((s) => <option key={s.key} value={s.key} className="bg-ink-soft">{s.label}</option>)}
              </select>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-mist">Tri</p>
              <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}
                className="mt-3 rounded-full border border-ink-line bg-ink px-4 py-2 text-sm text-cream focus:border-gold focus:outline-none">
                <option value="recent">Plus récents</option>
                <option value="old">Plus anciens</option>
                <option value="az">Titre (A–Z)</option>
              </select>
            </div>
          </div>

          <p className="mt-6 text-xs text-mist">{sorted.length} messages au total</p>

          {/* Grid */}
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {paged.map((msg) => (
              <a key={msg.slug} href={`https://youtu.be/${msg.ytId}`} target="_blank" rel="noreferrer"
                className="group block overflow-hidden rounded-2xl border border-ink-line bg-ink-card/60 card-lift">
                <div className="relative aspect-video bg-ink">
                  <img src={`https://i.ytimg.com/vi/${msg.ytId}/hqdefault.jpg`} alt={msg.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-gold/90">
                      <svg viewBox="0 0 24 24" className="h-6 w-6 text-ink" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                    </span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-mist">{msg.date}</p>
                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-cream line-clamp-2 group-hover:text-gold transition-colors">{msg.title}</h3>
                  <p className="mt-1.5 text-sm text-mist">Par {msg.author}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {msg.categories.map((c) => <span key={c} className="rounded-full bg-gold/10 px-2.5 py-1 text-[10px] font-semibold text-gold">{c}</span>)}
                  </div>
                </div>
              </a>
            ))}
          </div>

          {paged.length === 0 && (
            <p className="mt-12 text-center text-sm text-mist">Aucun message ne correspond à ces filtres.</p>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              <button disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="grid h-10 w-10 place-items-center rounded-full border border-ink-line text-cream transition hover:border-gold disabled:opacity-30">
                <span aria-hidden>←</span>
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button key={i} onClick={() => setPage(i + 1)}
                  className={`h-10 w-10 rounded-full font-display text-sm font-bold transition ${page === i + 1 ? "bg-gold text-ink" : "border border-ink-line text-cream hover:border-gold/50"}`}>
                  {String(i + 1).padStart(2, "0")}
                </button>
              ))}
              <button disabled={page === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="grid h-10 w-10 place-items-center rounded-full border border-ink-line text-cream transition hover:border-gold disabled:opacity-30">
                <span aria-hidden>→</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}