"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const slides = [
  {
    image: "/images/hero-adoration.jpg",
    alt: "La Fondation La Grâce Parle en action",
    tagline: "Fondation La Grâce Parle",
    title: "L'évangile au service du développement durable",
    text: "Une fondation à but non lucratif dédiée à l'éducation, à la solidarité et à l'amour du Christ au Bénin et au-delà.",
    cta: { href: "/a-propos", label: "Découvrir notre mission" },
  },
  {
    image: "/images/hero-joie.jpg",
    alt: "La joie et la solidarité au cœur de nos actions",
    tagline: "Fondation La Grâce Parle",
    title: "Éclairer les âmes, répandre l'amour",
    text: "Éduquer, secourir et promouvoir les droits de l'homme dans les communautés béninoises et d'Afrique de l'Ouest.",
    cta: { href: "/hand-of-hope", label: "Hand Of Hope" },
  },
  {
    image: "/images/hero-communaute.jpg",
    alt: "Nos actions communautaires",
    tagline: "Fondation La Grâce Parle",
    title: "Ensemble pour un monde meilleur",
    text: "Solidarité, éducation, environnement, culture locale et santé : agissons main dans la main pour transformer des vies.",
    cta: { href: "/ministeres", label: "Nos actions" },
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((i) => (i + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[85vh] min-h-[600px] overflow-hidden" id="contenu" aria-label="Hero">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-[1.4s] ease-in-out ${
            i === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <div className="absolute inset-0">
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              className="object-cover"
              sizes="100vw"
              priority={i === 0}
            />
            <div className="absolute inset-0 hero-vignette" />
          </div>
        </div>
      ))}

      <div className="absolute inset-0 z-20 flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.35em] text-gold mb-4">
              {slides[current].tagline}
            </p>
            <h1
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-cream mb-5 text-balance"
              key={current}
              style={{ animation: "fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both" }}
            >
              {slides[current].title}
            </h1>
            <p
              className="text-base sm:text-lg text-mist mb-8 max-w-lg"
              key={`t-${current}`}
              style={{ animation: "fadeUp 0.9s 0.15s cubic-bezier(0.22, 1, 0.36, 1) both" }}
            >
              {slides[current].text}
            </p>
            <div
              key={`c-${current}`}
              style={{ animation: "fadeUp 0.9s 0.3s cubic-bezier(0.22, 1, 0.36, 1) both" }}
            >
              <Link
                href={slides[current].cta.href}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft"
              >
                {slides[current].cta.label}
                <span aria-hidden className="text-ink/50">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Diapositive ${i + 1}`}
            className={`h-1 rounded-full transition-all duration-500 ${
              i === current ? "w-10 bg-gold" : "w-4 bg-cream/30 hover:bg-cream/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}