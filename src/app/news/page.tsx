"use client";

import { useLang } from "@/components/LangProvider";
import { Reveal } from "@/components/Reveal";
import { Card, PageHero, Section } from "@/components/ui";

export default function News() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t.news.title} intro={t.news.intro} />
      <Section className="space-y-5">
        {t.news.items.map((n, i) => (
          <Reveal key={n.t} delay={i * 100}>
            <Card>
              <time className="text-xs uppercase tracking-widest text-violet-glow">{n.date}</time>
              <h2 className="mt-1 font-display text-xl font-bold">{n.t}</h2>
              <p className="mt-2 text-white/70">{n.d}</p>
            </Card>
          </Reveal>
        ))}
      </Section>
    </>
  );
}
