"use client";

import { useState, type FormEvent } from "react";
import { useLang } from "@/components/LangProvider";
import { PageHero, Section } from "@/components/ui";
import { CONTACT_EMAIL } from "@/lib/assets";

const field = "w-full rounded-xl border border-white/15 bg-panel px-4 py-3 text-white placeholder-white/40 focus:border-cyan-glow focus:outline-none";

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!CONTACT_EMAIL) return;
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n${f.get("name")} <${f.get("email")}>`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("WOOBENS STUDIO")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <PageHero title={c.title} intro={c.intro} />
      <Section>
        <form onSubmit={submit} className="mx-auto max-w-xl space-y-4">
          <label className="block"><span className="mb-1 block text-sm text-white/70">{c.name}</span><input name="name" required className={field} /></label>
          <label className="block"><span className="mb-1 block text-sm text-white/70">{c.email}</span><input name="email" type="email" required className={field} /></label>
          <label className="block"><span className="mb-1 block text-sm text-white/70">{c.message}</span><textarea name="message" rows={5} required className={field} /></label>
          <button type="submit" disabled={!CONTACT_EMAIL} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50">{c.send}</button>
          {!CONTACT_EMAIL && <p className="text-sm text-white/60">{c.unavailable}</p>}
          {sent && <p className="text-sm text-cyan-glow">{c.sent}</p>}
        </form>
      </Section>
    </>
  );
}
