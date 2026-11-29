"use client";

import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { asset } from "@/lib/assets";
import { useLang } from "./LangProvider";

export function PageHero({ title, intro }: { title: string; intro: string }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 pb-14 pt-32 md:pt-40">
      <div className="pointer-events-none absolute -top-24 start-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-glow/30 blur-3xl animate-pulseGlow" />
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <h1 className="font-display text-4xl font-bold md:text-6xl">
            <span className="bg-gradient-to-r from-white via-cyan-glow to-violet-glow bg-clip-text text-transparent">{title}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/70">{intro}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-auto max-w-6xl px-5 py-16 ${className}`}>{children}</section>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-electric/60 hover:shadow-[0_0_32px_-8px_#1e90ff] ${className}`}>
      {children}
    </div>
  );
}

/** Image with a "Concept visual" badge. */
export function ConceptImage({ src, alt, className = "", showBadge = true, contain = false }: { src: string; alt: string; className?: string; showBadge?: boolean; contain?: boolean }) {
  const { t } = useLang();
  return (
    <div className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-panel ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(src)} alt={alt} loading="lazy" className={`h-full w-full transition duration-700 group-hover:scale-105 ${contain ? "object-contain" : "object-cover object-top"}`} />
      {showBadge && (
        <span className="absolute start-3 top-3 rounded-full border border-cyan-glow/40 bg-black/70 px-3 py-1 text-xs font-medium uppercase tracking-wide text-cyan-glow backdrop-blur">
          {t.concept}
        </span>
      )}
    </div>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="mb-8 font-display text-2xl font-bold md:text-4xl">{children}</h2>;
}
