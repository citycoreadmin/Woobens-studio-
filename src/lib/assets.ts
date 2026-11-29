export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefix a public asset path with the GitHub Pages base path. */
export const asset = (p: string) => `${BASE_PATH}${p}`;

export const IMG = {
  logo: "/images/branding/woobens-studio.png",
  cityCore: "/images/branding/citycore-admin.jpg",
  okapKey: "/images/branding/okap-city-rp.jpg",
  justice: "/images/okap-city/justice.jpg",
  presidency: "/images/okap-city/presidency.jpg",
  fbi: "/images/okap-city/fbi.jpg",
  police: "/images/okap-city/police.jpg",
  ems: "/images/okap-city/ems.jpg",
  military: "/images/okap-city/military.jpg",
  scene1: "/images/okap-city/police-scene-01.jpg",
  scene2: "/images/okap-city/police-scene-02.jpg",
  scene3: "/images/okap-city/police-scene-03.jpg",
  airport: "/images/okap-city/airport-security.png",
} as const;

export type FactionKey = "justice" | "presidency" | "fbi" | "police" | "ems" | "military";
export const FACTIONS: FactionKey[] = ["presidency", "justice", "fbi", "police", "ems", "military"];

/** The 10 OKAP CITY RP reference images used in the gallery. */
export const OKAP_GALLERY: { id: string; src: string; key: string }[] = [
  { id: "presidency", src: IMG.presidency, key: "presidency" },
  { id: "justice", src: IMG.justice, key: "justice" },
  { id: "fbi", src: IMG.fbi, key: "fbi" },
  { id: "police", src: IMG.police, key: "police" },
  { id: "ems", src: IMG.ems, key: "ems" },
  { id: "military", src: IMG.military, key: "military" },
  { id: "scene1", src: IMG.scene1, key: "scene1" },
  { id: "scene2", src: IMG.scene2, key: "scene2" },
  { id: "scene3", src: IMG.scene3, key: "scene3" },
  { id: "airport", src: IMG.airport, key: "airport" },
];

/** Set to an address to make the contact form open the visitor's mail app. */
export const CONTACT_EMAIL = "";
