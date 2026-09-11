import Link from "next/link";
import { site } from "@/data/site";

const linkGroups = [
  {
    title: "À propos",
    links: [
      { href: "/a-propos#vision", label: "Notre Vision" },
      { href: "/a-propos#mission", label: "Notre Mission" },
      { href: "/a-propos#valeurs", label: "Nos Valeurs" },
      { href: "/a-propos#leadership", label: "Le Fondateur" },
    ],
  },
  {
    title: "Nos actions",
    links: [
      { href: "/ministeres", label: "Centre La Grâce Parle" },
      { href: "/philharmonie", label: "L'Orchestre Philharmonie" },
      { href: "/hand-of-hope", label: "Hand Of Hope" },
      { href: "/messages", label: "Messages" },
      { href: "/temoignages", label: "Témoignages" },
    ],
  },
  {
    title: "Nous rejoindre",
    links: [
      { href: "/nous-rejoindre#parcours", label: "Première visite" },
      { href: "/requetes-de-priere", label: "Requêtes de prière" },
      { href: "/nous-rejoindre#formulaire", label: "Devenir membre" },
      { href: "/boutique", label: "Boutique" },
      { href: "/donner", label: "Faire un don" },
      { href: "/faq", label: "FAQ" },
    ],
  },
];

const socials = [
  { href: site.socials.facebook, label: "Facebook", d: "M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.62 9.13 8.35 9.88v-6.99H7.9V12h2.45V9.8c0-2.42 1.44-3.76 3.65-3.76 1.06 0 2.16.19 2.16.19v2.37H15.1c-1.2 0-1.58.75-1.58 1.51V12h2.69l-.43 2.89h-2.26v6.99C18.38 21.13 22 16.99 22 12z" },
  { href: site.socials.youtube, label: "YouTube", d: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.52 3.55 12 3.55 12 3.55s-7.52 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.86.5 9.38.5 9.38.5s7.52 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" },
  { href: site.socials.tiktok, label: "TikTok", d: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3 0 .58.05.85.13V9.4a6.33 6.33 0 0 0-8.27 5.56 6.34 6.34 0 0 0 1.82 4.55A6.34 6.34 0 0 0 12.3 21c1.84 0 3.5-.78 4.66-2.05.97-1.08 1.51-2.45 1.51-3.91v-4.15c.67.39 1.4.67 2.14.77v-3.2c-.68-.08-1.33-.32-1.89-.73z" },
  { href: site.socials.instagram, label: "Instagram", d: "M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85 0 3.2-.01 3.58-.07 4.85-.15 3.23-1.65 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07-3.2 0-3.58-.01-4.85-.07-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85 0-3.2.01-3.58.07-4.85.15-3.23 1.66-4.77 4.92-4.92 1.27-.06 1.65-.07 4.85-.07zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm6.41-11.85a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z" },
  { href: `https://wa.me/${site.whatsapp}`, label: "WhatsApp", d: "M12.04 2a9.9 9.9 0 0 0-8.51 14.92L2 22l5.25-1.51A9.9 9.9 0 1 0 12.04 2zm5.86 14.09c-.25.7-1.45 1.34-2.02 1.43-.51.08-1.18.11-1.9-.12a16.44 16.44 0 0 1-1.69-.63c-2.98-1.29-4.92-4.31-5.07-4.51-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.05-2.48c.27-.3.6-.37.8-.37s.4.01.57.01c.19.01.43-.07.66.5.25.6.83 2.07.9 2.22.07.15.12.33.02.53-.09.2-.14.32-.28.5-.14.17-.3.39-.42.52-.14.14-.29.3-.13.58.17.28.74 1.22 1.59 1.98 1.09.98 2.01 1.28 2.3 1.43.28.15.45.12.61-.07.17-.2.71-.82.9-1.1.19-.28.37-.23.62-.14.25.1 1.59.75 1.87.89.27.14.45.2.52.32.07.11.07.66-.19 1.37z" },
  { href: site.socials.radio, label: "Radio en ligne", d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.11 0 .34.02.49.16.13.11.15.27.16.4z" },
];

export function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr_1.1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-ink-card ring-1 ring-inset ring-white/10">
                <img src="/images/logo.png" alt="Logo La Grâce Parle" className="h-full w-full object-cover" />
              </span>
              <span className="font-display font-bold text-cream text-xl">
                La Grâce <span className="text-gold">Parle</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">
              {site.tagline}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-ink-line bg-ink-card text-mist transition hover:border-gold hover:text-gold"
                >
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden>
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {linkGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-cream">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-mist transition hover:text-gold"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="space-y-5 text-sm">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-cream">Localisation</h3>
              <p className="mt-3 text-mist leading-relaxed">{site.address}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-cream">Téléphone</h3>
              <p className="mt-3 space-y-1 text-mist">
                <span className="block">{site.phone1}</span>
                <span className="block">{site.phone2}</span>
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-cream">Horaires des cultes</h3>
              <ul className="mt-3 space-y-1 text-mist">
                {site.hours.map((h) => (
                  <li key={h.day}>
                    <span className="text-cream/90">{h.day}</span> · {h.time}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-ink-line pt-8">
          <p className="text-xs text-mist">
            Dons &amp; paiements 100 % sécurisés · Mobile Money (Mixx by Yas, Flooz / Moov Money), carte bancaire et virement.
          </p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-mist">
              © 2026 {site.name}, Fondation, Cotonou, Bénin. Tous droits réservés.
            </p>
            <div className="flex items-center gap-4 text-xs text-mist">
              <Link href="/mentions-legales" className="transition hover:text-gold">
                Mentions légales
              </Link>
              <span className="text-ink-line">·</span>
              <Link href="/confidentialite" className="transition hover:text-gold">
                Confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-ink-line py-5 text-center text-xs tracking-[0.3em] uppercase text-gold/70">
        {site.verseFooter}
      </div>
    </footer>
  );
}