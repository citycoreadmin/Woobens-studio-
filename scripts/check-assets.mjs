import { existsSync, readFileSync, statSync } from "node:fs";

const src = readFileSync("src/lib/assets.ts", "utf8");
const paths = [...src.matchAll(/"(\/images\/[^"]+)"/g)].map((m) => m[1]);
const required = [
  "branding/woobens-studio.png",
  "branding/citycore-admin.jpg",
  "branding/okap-city-rp.jpg",
  ...["justice", "presidency", "fbi", "police", "ems", "military", "police-scene-01", "police-scene-02", "police-scene-03"].map(
    (n) => `okap-city/${n}.jpg`,
  ),
  "okap-city/airport-security.png",
];

let failed = false;
for (const r of required) {
  const file = `public/images/${r}`;
  if (!existsSync(file) || statSync(file).size === 0) {
    console.error(`MISSING file: ${file}`);
    failed = true;
  }
  if (!paths.includes(`/images/${r}`)) {
    console.error(`NOT REFERENCED in src/lib/assets.ts: /images/${r}`);
    failed = true;
  }
}
for (const p of paths) {
  if (!existsSync(`public${p}`)) {
    console.error(`Referenced but missing: public${p}`);
    failed = true;
  }
}
if (failed) process.exit(1);
console.log(`OK: ${required.length} images present and referenced.`);
