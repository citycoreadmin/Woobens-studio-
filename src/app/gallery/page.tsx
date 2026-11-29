"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { Reveal } from "@/components/Reveal";
import { H2, PageHero, Section } from "@/components/ui";
import { asset, IMG, OKAP_GALLERY } from "@/lib/assets";

interface Item { src: string; caption: string; concept: boolean }

export default function Gallery() {
  const { t } = useLang();
  const g = t.gallery;
  const [open, setOpen] = useState<Item | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const branding: Item[] = [
    { src: IMG.logo, caption: g.captions.logo, concept: false },
    { src: IMG.cityCore, caption: g.captions.cityCore, concept: false },
  ];
  const okap: Item[] = [
    { src: IMG.okapKey, caption: g.captions.okapKey, concept: true },
    ...OKAP_GALLERY.map((i) => ({ src: i.src, caption: g.captions[i.key], concept: true })),
  ];

  const grid = (items: Item[]) => (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
      {items.map((it, i) => (
        <Reveal key={it.src} delay={(i % 3) * 80} className="break-inside-avoid">
          <button onClick={() => setOpen(it)} className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-panel text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(it.src)} alt={it.caption} loading="lazy" className="w-full transition duration-700 group-hover:scale-105" />
            {it.concept && <span className="absolute start-3 top-3 rounded-full border border-cyan-glow/40 bg-black/70 px-3 py-1 text-xs uppercase tracking-wide text-cyan-glow">{t.concept}</span>}
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4 text-sm font-medium">{it.caption}</span>
          </button>
        </Reveal>
      ))}
    </div>
  );

  return (
    <>
      <PageHero title={g.title} intro={g.intro} />
      <Section>
        <H2>{g.branding}</H2>
        {grid(branding)}
      </Section>
      <Section>
        <H2>{g.okap}</H2>
        <p className="-mt-5 mb-6 text-sm text-white/60">{t.conceptNote}</p>
        {grid(okap)}
      </Section>

      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.caption} onClick={() => setOpen(null)} className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-3 bg-black/90 p-4">
          <button className="absolute end-4 top-4 rounded-full border border-white/30 px-4 py-1.5 text-sm" onClick={() => setOpen(null)}>{t.close}</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(open.src)} alt={open.caption} className="max-h-[78vh] max-w-full rounded-xl object-contain" onClick={(e) => e.stopPropagation()} />
          <p className="text-center text-white/80">
            {open.caption}
            {open.concept && <span className="ms-2 text-cyan-glow">· {t.concept}</span>}
          </p>
        </div>
      )}
    </>
  );
}
