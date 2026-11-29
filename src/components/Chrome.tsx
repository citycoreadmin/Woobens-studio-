"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { asset, IMG } from "@/lib/assets";
import { LANGS } from "@/lib/i18n";
import { useLang } from "./LangProvider";

const LINKS = [
  ["/", "home"],
  ["/about", "about"],
  ["/games", "games"],
  ["/applications", "apps"],
  ["/gallery", "gallery"],
  ["/news", "news"],
  ["/team", "team"],
  ["/careers", "careers"],
  ["/contact", "contact"],
] as const;

export function Header() {
  const { t, lang, setLang } = useLang();
  const path = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(IMG.logo)} alt="WOOBENS STUDIO logo" width={44} height={44} className="h-11 w-11 rounded-lg object-cover" />
          <span className="hidden font-display text-sm font-bold tracking-widest sm:block">WOOBENS STUDIO</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {LINKS.map(([href, key]) => (
            <Link key={href} href={href} className={`rounded-full px-3 py-1.5 text-sm transition ${path === href ? "bg-electric/20 text-cyan-glow" : "text-white/70 hover:text-white"}`}>
              {t.nav[key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <select
            aria-label="Language"
            value={lang}
            onChange={(e) => setLang(e.target.value as typeof lang)}
            className="rounded-lg border border-white/15 bg-panel px-2 py-1.5 text-sm text-white"
          >
            {LANGS.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-lg border border-white/15 p-2 lg:hidden">
            <span className="block h-0.5 w-5 bg-white" />
            <span className="mt-1.5 block h-0.5 w-5 bg-white" />
            <span className="mt-1.5 block h-0.5 w-5 bg-white" />
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-ink/95 px-5 py-3 lg:hidden" aria-label="Mobile">
          <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3">
            {LINKS.map(([href, key]) => (
              <li key={href}>
                <Link href={href} onClick={() => setOpen(false)} className={`block rounded-lg px-3 py-2 ${path === href ? "bg-electric/20 text-cyan-glow" : "text-white/80"}`}>
                  {t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="mt-10 border-t border-white/10 bg-panel/60">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(IMG.logo)} alt="WOOBENS STUDIO" width={56} height={56} className="h-14 w-14 rounded-lg object-cover" />
            <div>
              <p className="font-display font-bold tracking-widest">WOOBENS STUDIO</p>
              <p className="text-sm text-white/60">Building the Future of Digital Worlds</p>
            </div>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/70">
            {LINKS.map(([href, key]) => (
              <li key={href}>
                <Link href={href} className="hover:text-cyan-glow">
                  {t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 text-xs text-white/50">
          © {new Date().getFullYear()} WOOBENS STUDIO. {t.footer.rights} {t.footer.disclaimer}
        </p>
      </div>
    </footer>
  );
}
