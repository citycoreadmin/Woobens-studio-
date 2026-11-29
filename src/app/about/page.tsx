"use client";

import { useLang } from "@/components/LangProvider";
import { Reveal } from "@/components/Reveal";
import { Card, H2, PageHero, Section } from "@/components/ui";

export default function About() {
  const { t } = useLang();
  const a = t.about;
  return (
    <>
      <PageHero title={a.title} intro={a.intro} />
      <Section>
        <Reveal className="max-w-3xl space-y-4 text-lg text-white/75">
          <p>{a.p1}</p>
          <p>{a.p2}</p>
        </Reveal>
      </Section>
      <Section>
        <Reveal>
          <Card className="border-violet-glow/30">
            <h2 className="mb-2 font-display text-2xl font-bold">{a.mission}</h2>
            <p className="text-xl text-white/80">{a.missionText}</p>
          </Card>
        </Reveal>
      </Section>
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {a.values.map((v, i) => (
            <Reveal key={v.t} delay={i * 100}>
              <Card className="h-full">
                <H2>{v.t}</H2>
                <p className="-mt-4 text-white/70">{v.d}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
