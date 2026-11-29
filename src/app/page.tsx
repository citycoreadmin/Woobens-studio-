"use client";

import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import { Reveal } from "@/components/Reveal";
import { Card, ConceptImage, H2, Section } from "@/components/ui";
import { asset, FACTIONS, IMG } from "@/lib/assets";

export default function Home() {
  const { t } = useLang();
  return (
    <>
      <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-16">
        <div className="bg-grid absolute inset-0" />
        <div className="pointer-events-none absolute -start-32 top-20 h-96 w-96 rounded-full bg-electric/30 blur-3xl animate-pulseGlow" />
        <div className="pointer-events-none absolute -end-32 bottom-10 h-96 w-96 rounded-full bg-violet-glow/30 blur-3xl animate-pulseGlow" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-electric/10 to-transparent animate-scan" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-2">
          <Reveal>
            <p className="mb-4 inline-block rounded-full border border-cyan-glow/40 px-4 py-1 text-xs uppercase tracking-[0.25em] text-cyan-glow">{t.home.kicker}</p>
            <h1 className="font-display text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              WOOBENS <span className="bg-gradient-to-r from-electric via-cyan-glow to-violet-glow bg-clip-text text-transparent">STUDIO</span>
            </h1>
            <p className="mt-4 font-display text-lg text-white sm:text-xl">Building the Future of Digital Worlds</p>
            {t.slogan !== "Building the Future of Digital Worlds" && <p className="mt-1 text-white/60">{t.slogan}</p>}
            <p className="mt-5 max-w-lg text-white/70">{t.home.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/games" className="btn-primary">{t.home.cta1}</Link>
              <Link href="/applications" className="btn-ghost">{t.home.cta2}</Link>
            </div>
          </Reveal>
          <Reveal delay={150} className="flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(IMG.logo)} alt="WOOBENS STUDIO logo" width={520} height={520} className="w-full max-w-[420px] animate-float rounded-3xl shadow-[0_0_80px_-10px_#6d28d9]" />
          </Reveal>
        </div>
      </section>

      <Section>
        <Reveal><H2>{t.home.pillars}</H2></Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {t.home.items.map((i, n) => (
            <Reveal key={i.t} delay={n * 100}>
              <Card className="h-full">
                <h3 className="mb-2 font-display text-lg font-bold text-cyan-glow">{i.t}</h3>
                <p className="text-white/70">{i.d}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <Reveal><H2>{t.home.featured}</H2></Reveal>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <Reveal><ConceptImage src={IMG.okapKey} alt="OKAP CITY RP key art" className="aspect-[3/2]" /></Reveal>
          <Reveal delay={120}>
            <p className="mb-6 text-lg text-white/75">{t.home.featuredIntro}</p>
            <div className="mb-6 flex flex-wrap gap-2">
              {FACTIONS.map((f) => (
                <span key={f} className="rounded-full border border-violet-glow/40 bg-violet-glow/10 px-3 py-1 text-sm">{t.games.factions[f].name}</span>
              ))}
            </div>
            <Link href="/games" className="btn-primary">{t.learn}</Link>
          </Reveal>
        </div>
        <p className="mt-4 text-xs text-white/50">{t.conceptNote}</p>
      </Section>

      <Section>
        <div className="grid items-center gap-8 rounded-3xl border border-electric/30 bg-gradient-to-br from-electric/10 to-violet-glow/10 p-6 md:grid-cols-[240px_1fr] md:p-10">
          <Reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(IMG.cityCore)} alt="CityCore Admin logo" width={240} height={240} loading="lazy" className="mx-auto w-48 rounded-3xl md:w-full" />
          </Reveal>
          <Reveal delay={120}>
            <h2 className="font-display text-2xl font-bold md:text-3xl">{t.apps.name}</h2>
            <p className="mt-1 text-cyan-glow">{t.apps.status}</p>
            <p className="mt-3 text-white/75">{t.apps.text}</p>
            <Link href="/applications" className="btn-ghost mt-6">{t.learn}</Link>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
