"use client";

import { useEffect, useState } from "react";

type CountdownProps = {
  target: string;
  compact?: boolean;
};

function getParts(target: string) {
  const now = new Date();
  const diff = Math.max(0, new Date(target).getTime() - now.getTime());
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return { d, h, m, s };
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export function Countdown({ target, compact = false }: CountdownProps) {
  const [parts, setParts] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const update = () => setParts(getParts(target));
    const id = setTimeout(update, 0);
    const timer = setInterval(update, 1000);
    return () => {
      clearTimeout(id);
      clearInterval(timer);
    };
  }, [target]);

  const cells = [
    { label: "Jours", value: parts.d },
    { label: "Heures", value: parts.h },
    { label: "Min", value: parts.m },
    { label: "Sec", value: parts.s },
  ];

  return (
    <div className={`grid grid-cols-4 gap-3 ${compact ? "max-w-md" : "max-w-lg mx-auto"}`}>
      {cells.map((c) => (
        <div key={c.label} className="rounded-2xl border border-gold/25 bg-ink-card/80 px-3 py-4 text-center backdrop-blur">
          <p className="font-display text-3xl font-black gold-text sm:text-4xl lg:text-5xl tabular-nums">
            {pad2(c.value)}
          </p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-mist sm:text-xs">
            {c.label}
          </p>
        </div>
      ))}
    </div>
  );
}