# WOOBENS STUDIO

Official website — *Building the Future of Digital Worlds*.

Next.js 14 (static export) · TypeScript · Tailwind CSS. Languages: English, Français, Kreyòl ayisyen, العربية (RTL). No database, authentication or Supabase.

## Develop
```
npm install
npm run dev
npm test        # asset, i18n and type checks
npm run build   # static site in ./out
```

## GitHub Pages
`.github/workflows/deploy.yml` builds with `NEXT_PUBLIC_BASE_PATH=/<repo-name>` and deploys `out/`.
In the repo: **Settings → Pages → Source: GitHub Actions**. For a custom domain / user site, leave `NEXT_PUBLIC_BASE_PATH` empty.

## Notes
- Original images live in `public/images/` (see `ASSETS-README.md`) and are used unmodified.
- OKAP CITY RP imagery is labelled "Concept visual" until verified as real gameplay. Confirm publishing rights before going live.
- Contact form: set `CONTACT_EMAIL` in `src/lib/assets.ts` to enable it (opens the visitor's mail app).
