"use client";

import { useLang } from "@/components/LangProvider";
import { Reveal } from "@/components/Reveal";
import { Card, PageHero, Section } from "@/components/ui";

export default function About() {
  const { t } = useLang();
  const a = t.about;
  return (
    <>
      <PageHero title={a.title} intro={a.intro} />
      <Section>
        <Reveal className="max-w-3xl text-lg text-white/75">
          <p>{a.p1}</p>
        </Reveal>
      </Section>
      <Section>
        <Reveal>
          <Card className="border-violet-glow/30">
            <h2 className="mb-2 font-display text-lg text-cyan-glow">{a.mission}</h2>
            <p className="font-display text-xl md:text-2xl">{a.missionText}</p>
          </Card>
        </Reveal>
      </Section>
    </>
  );
}
