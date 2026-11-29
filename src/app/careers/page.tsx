"use client";

import { useLang } from "@/components/LangProvider";
import { Reveal } from "@/components/Reveal";
import { Card, PageHero, Section } from "@/components/ui";
import Link from "next/link";
export default function Careers() {
  const { t } = useLang();
  const c = t.careers;
  return (
    <>
      <PageHero title={c.title} intro={c.intro} />
      <Section>
        <Reveal>
          <Card><p className="text-white/70">{c.empty}</p></Card>
        </Reveal>
        <Reveal className="mt-10">
          <h2 className="font-display text-2xl font-bold">{c.how}</h2>
          <p className="mt-2 max-w-2xl text-white/70">{c.howText}</p>
          <Link href="/contact" className="btn-primary mt-5">{t.nav.contact}</Link>
        </Reveal>
      </Section>
    </>
  );
}
