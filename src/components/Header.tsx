"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/ministeres", label: "Nos actions" },
  { href: "/temoignages", label: "Témoignages" },
  { href: "/donner", label: "Donner" },
  { href: "/boutique", label: "Boutique" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-ink/95 backdrop-blur-md border-b border-ink-line shadow-lg shadow-black/30"
          : "bg-gradient-to-b from-ink/80 to-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group" aria-label={site.name}>
            <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-ink-card ring-1 ring-inset ring-white/10">
              <img src="/images/logo.png" alt="Logo La Grâce Parle" className="h-full w-full object-cover" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display font-bold text-cream text-base tracking-tight">
                La Grâce <span className="text-gold">Parle</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.28em] text-mist mt-1">
                Cotonou · Bénin
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Navigation principale">
            {NAV.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors rounded-full ${
                    active
                      ? "text-gold"
                      : "text-cream/80 hover:text-cream"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-gold" />
                  )}
                </Link>
              );
            })}
            <Link
              href="/donner#faire-un-don"
              className="ml-3 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-gold-soft"
            >
              Faire un don
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden relative z-50 grid h-11 w-11 place-items-center rounded-full border border-ink-line bg-ink/60 text-cream"
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-full bg-current transition-all duration-300 ${
                  open ? "top-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-full bg-current transition-all duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-3 h-0.5 w-full bg-current transition-all duration-300 ${
                  open ? "top-1.5 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden fixed inset-0 top-16 z-40 bg-ink/98 backdrop-blur-xl transition-all duration-300 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-6 pt-6 pb-10 h-screen overflow-y-auto scrollbar-none" aria-label="Navigation mobile">
          {NAV.map((item, i) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${i * 40 + 60}ms` : "0ms" }}
                className={`rounded-2xl px-4 py-4 text-lg font-display font-semibold transition-all duration-300 ${
                  open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                } ${active ? "bg-ink-card text-gold" : "text-cream/90 hover:bg-ink-card"}`}
              >
                {item.label}
              </Link>
            );
          })}
          <div
            className={`mt-6 pt-6 border-t border-ink-line transition-all duration-300 ${
              open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
            style={{ transitionDelay: open ? "480ms" : "0ms" }}
          >
            <Link
              href="/donner#faire-un-don"
              className="flex w-full items-center justify-center rounded-full bg-gold px-5 py-4 text-base font-semibold text-ink"
            >
              Faire un don
            </Link>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex w-full items-center justify-center rounded-full border border-ink-line px-5 py-4 text-base font-medium text-cream"
            >
              WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}