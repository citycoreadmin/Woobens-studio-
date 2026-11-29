"use client";

import { useLang } from "@/components/LangProvider";
import { Reveal } from "@/components/Reveal";
import { Card, ConceptImage, H2, PageHero, Section } from "@/components/ui";
import { FACTIONS, IMG } from "@/lib/assets";

export default function Games() {
  const { t } = useLang();
  const g = t.games;
  return (
    <>
      <PageHero title={g.title} intro={g.intro} />
      <Section>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <Reveal><ConceptImage src={IMG.okapKey} alt="OKAP CITY RP key art" className="aspect-[3/2]" /></Reveal>
          <Reveal delay={120}>
            <p className="text-sm uppercase tracking-widest text-cyan-glow">{g.okapStatus}</p>
            <h2 className="mt-1 font-display text-3xl font-bold md:text-4xl">{g.okapTitle}</h2>
            <p className="mt-4 text-white/75">{g.okapText}</p>
          </Reveal>
        </div>
        <p className="mt-4 text-xs text-white/50">{t.conceptNote}</p>
      </Section>
      <Section>
        <Reveal><H2>{g.factionsTitle}</H2><p className="-mt-5 mb-8 text-white/70">{g.factionsIntro}</p></Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FACTIONS.map((f, i) => (
            <Reveal key={f} delay={(i % 3) * 100}>
              <Card className="h-full overflow-hidden !p-0">
                <ConceptImage src={IMG[f]} alt={g.factions[f].name} className="aspect-[4/3] !rounded-none !border-0" />
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-cyan-glow">{g.factions[f].name}</h3>
                  <p className="mt-1 text-sm text-white/70">{g.factions[f].d}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
