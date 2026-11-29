"use client";

import { useLang } from "@/components/LangProvider";
import { Reveal } from "@/components/Reveal";
import { Card, H2, PageHero, Section } from "@/components/ui";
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
      <Section>
        <Reveal><H2>{a.featuresTitle}</H2></Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {a.features.map((f, i) => (
            <Reveal key={f.t} delay={(i % 2) * 100}>
              <Card className="h-full">
                <h3 className="font-display font-bold text-cyan-glow">{f.t}</h3>
                <p className="mt-1 text-white/70">{f.d}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
