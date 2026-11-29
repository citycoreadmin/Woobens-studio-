"use client";

import { useLang } from "@/components/LangProvider";
import { Reveal } from "@/components/Reveal";
import { Card, PageHero, Section } from "@/components/ui";

export default function Team() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t.team.title} intro={t.team.intro} />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2">
          {t.team.roles.map((r, i) => (
            <Reveal key={r.t} delay={(i % 2) * 100}>
              <Card className="h-full">
                <h2 className="font-display text-lg font-bold text-cyan-glow">{r.t}</h2>
                <p className="mt-1 text-white/70">{r.d}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-white/60">{t.team.note}</p>
      </Section>
    </>
  );
}
