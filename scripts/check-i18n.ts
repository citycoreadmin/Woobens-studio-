import { dictionaries } from "../src/lib/i18n";

const keys = (o: unknown, p = ""): string[] =>
  typeof o === "string"
    ? o.trim() ? [] : [`${p} is empty`]
    : Object.entries(o as object).flatMap(([k, v]) => keys(v, p ? `${p}.${k}` : k));
const shape = (o: unknown, p = ""): string[] =>
  typeof o === "string" ? [p] : Object.entries(o as object).flatMap(([k, v]) => shape(v, p ? `${p}.${k}` : k));

const base = shape(dictionaries.en).sort().join("\n");
let bad = false;
for (const [lang, d] of Object.entries(dictionaries)) {
  const errs = keys(d);
  if (errs.length || shape(d).sort().join("\n") !== base) { console.error(lang, errs); bad = true; }
}
if (bad) process.exit(1);
console.log("OK: en/fr/ht/ar dictionaries complete.");
