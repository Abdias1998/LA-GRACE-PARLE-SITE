"use client";

import { useState, type FormEvent } from "react";

type NewsletterProps = {
  className?: string;
};

export function Newsletter({ className = "" }: NewsletterProps) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 5000);
  }

  return (
    <div className={`relative overflow-hidden rounded-3xl border border-ink-line bg-ink-card/80 p-8 md:p-12 ${className}`}>
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl" aria-hidden />
      <h3 className="font-display text-2xl font-bold text-cream sm:text-3xl">
        The Monthly Meditation
      </h3>
      <p className="mt-3 max-w-lg text-mist">
        Recevez une méditation chaque premier du mois, directement dans votre boîte mail.
      </p>
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          placeholder="Adresse email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 rounded-full border border-ink-line bg-ink px-5 py-3.5 text-sm text-cream placeholder:text-mist/70 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
        />
        <button
          type="submit"
          className="rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold-soft disabled:opacity-50"
          disabled={sent}
        >
          {sent ? "Inscrit ✓" : "S'inscrire"}
        </button>
      </form>
      <p className="mt-4 text-xs text-mist/70">
        En vous inscrivant, vous acceptez de recevoir les nouvelles et invitations. Vous pouvez vous désinscrire à tout moment.
      </p>
    </div>
  );
}