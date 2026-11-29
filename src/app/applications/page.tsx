"use client";

import { useLang } from "@/components/LangProvider";
import { Reveal } from "@/components/Reveal";
import { PageHero, Section } from "@/components/ui";
import { asset, IMG } from "@/lib/assets";

export default function Applications() {
  const { t } = useLang();
  const a = t.apps;
  return (
    <>
      <PageHero title={a.title} intro={a.intro} />
      <Section>
        <div className="grid items-center gap-8 md:grid-cols-[320px_1fr]">
          <Reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(IMG.cityCore)} alt="CityCore Admin logo" width={320} height={320} className="mx-auto w-64 animate-float rounded-3xl shadow-[0_0_60px_-10px_#1e90ff] md:w-full" />
          </Reveal>
          <Reveal delay={120}>
            <p className="text-sm uppercase tracking-widest text-cyan-glow">{a.status}</p>
            <h2 className="mt-1 font-display text-3xl font-bold md:text-4xl">{a.name}</h2>
            <p className="mt-4 text-lg text-white/75">{a.text}</p>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
