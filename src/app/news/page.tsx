"use client";

import { useLang } from "@/components/LangProvider";
import { Reveal } from "@/components/Reveal";
import { Card, PageHero, Section } from "@/components/ui";

export default function News() {
  const { t } = useLang();
  const c = t.news;
  return (
    <>
      <PageHero title={c.title} intro={c.intro} />
      <Section>
        <Reveal>
          <Card><p className="text-white/70">{c.empty}</p></Card>
        </Reveal>

      </Section>
    </>
  );
}
