"use client";

import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import { Reveal } from "@/components/Reveal";
import { Card, PageHero, Section } from "@/components/ui";

export default function Careers() {
  const { t } = useLang();
  const c = t.careers;
  return (
    <>
      <PageHero title={c.title} intro={c.intro} />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2">
          {c.roles.map((r, i) => (
            <Reveal key={r.t} delay={(i % 2) * 100}>
              <Card className="h-full">
                <h2 className="font-display text-lg font-bold text-cyan-glow">{r.t}</h2>
                <p className="mt-1 text-white/70">{r.d}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <h2 className="font-display text-2xl font-bold">{c.how}</h2>
          <p className="mt-2 max-w-2xl text-white/70">{c.howText}</p>
          <Link href="/contact" className="btn-primary mt-5">{t.nav.contact}</Link>
        </Reveal>
      </Section>
    </>
  );
}
