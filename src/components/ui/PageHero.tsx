import { Reveal } from "@/components/ui/Reveal";

type PageHeroProps = {
  title: string;
  eyebrow?: string;
  image?: string;
  children?: React.ReactNode;
  crumb?: { href: string; label: string };
};

export function PageHero({ title, eyebrow, image, children, crumb }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden pt-24 pb-14 md:pt-32 md:pb-20">
      {image ? (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
          />
          <div className="absolute inset-0 hero-vignette" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-ink-soft to-ink" />
      )}
      <div className="absolute inset-0 opacity-30" aria-hidden>
        <svg className="h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1200 600">
          <path d="M0 480 L1200 380 V600 H0 Z" fill="rgba(201,164,71,0.08)" />
        </svg>
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {eyebrow ? (
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">{eyebrow}</p>
          ) : null}
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-cream sm:text-5xl lg:text-6xl text-balance">
            {title}
          </h1>
          {children ? <div className="mt-6 max-w-2xl">{children}</div> : null}
          {crumb ? (
            <nav className="mt-8 flex items-center gap-2 text-xs text-mist" aria-label="Fil d'ariane">
              <a href={crumb.href === "#top" ? "/" : crumb.href} className="transition hover:text-gold">
                Accueil
              </a>
              <span aria-hidden>/</span>
              <span className="text-cream">{crumb.label}</span>
            </nav>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}