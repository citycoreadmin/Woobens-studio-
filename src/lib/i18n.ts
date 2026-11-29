export type Lang = "en" | "fr" | "ht" | "ar";

export const LANGS: { code: Lang; label: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "English", dir: "ltr" },
  { code: "fr", label: "Français", dir: "ltr" },
  { code: "ht", label: "Kreyòl", dir: "ltr" },
  { code: "ar", label: "العربية", dir: "rtl" },
];

export const SLOGAN_EN = "Building the Future of Digital Worlds";

type Pair = { t: string; d: string };
type Faction = { name: string; d: string };

export interface Dict {
  nav: { home: string; about: string; games: string; apps: string; gallery: string; news: string; team: string; careers: string; contact: string };
  slogan: string;
  concept: string;
  conceptNote: string;
  learn: string;
  viewGallery: string;
  close: string;
  home: { kicker: string; intro: string; cta1: string; cta2: string; featured: string; featuredIntro: string; pillars: string; items: Pair[] };
  about: { title: string; intro: string; p1: string; p2: string; mission: string; missionText: string; values: Pair[] };
  games: { title: string; intro: string; okapTitle: string; okapStatus: string; okapText: string; factionsTitle: string; factionsIntro: string; factions: Record<string, Faction> };
  apps: { title: string; intro: string; name: string; status: string; text: string; featuresTitle: string; features: Pair[] };
  gallery: { title: string; intro: string; branding: string; okap: string; captions: Record<string, string> };
  news: { title: string; intro: string; items: { date: string; t: string; d: string }[] };
  team: { title: string; intro: string; roles: Pair[]; note: string };
  careers: { title: string; intro: string; roles: Pair[]; how: string; howText: string };
  contact: { title: string; intro: string; name: string; email: string; message: string; send: string; unavailable: string; sent: string };
  footer: { rights: string; disclaimer: string; explore: string };
}

const en: Dict = {
  nav: { home: "Home", about: "About", games: "Games", apps: "Applications", gallery: "Gallery", news: "News", team: "Team", careers: "Careers", contact: "Contact" },
  slogan: "Building the Future of Digital Worlds",
  concept: "Concept visual",
  conceptNote: "Reference and concept visuals — not verified as actual gameplay unless stated.",
  learn: "Learn more",
  viewGallery: "View gallery",
  close: "Close",
  home: {
    kicker: "Official studio website",
    intro: "WOOBENS STUDIO designs immersive roleplay worlds and the tools that run them.",
    cta1: "Explore our games",
    cta2: "Meet CityCore Admin",
    featured: "Featured world: OKAP CITY RP",
    featuredIntro: "A city roleplay universe with government, justice, security, medical and military factions.",
    pillars: "What we build",
    items: [
      { t: "Roleplay worlds", d: "Persistent city universes with deep factions and stories." },
      { t: "Community tools", d: "Administration applications that keep communities organised." },
      { t: "Digital experiences", d: "Polished, modern interfaces for players and staff." },
    ],
  },
  about: {
    title: "About WOOBENS STUDIO",
    intro: "A digital studio crafting worlds, communities and the technology behind them.",
    p1: "WOOBENS STUDIO is an independent studio focused on immersive roleplay experiences and community management software.",
    p2: "Our flagship projects are OKAP CITY RP, a city roleplay world, and CityCore Admin, an administration application for city communities.",
    mission: "Our mission",
    missionText: "To build the future of digital worlds, where creativity, community and technology meet.",
    values: [
      { t: "Immersion", d: "Every detail serves the story players tell." },
      { t: "Community", d: "We build with and for the people who play." },
      { t: "Craft", d: "Premium design and reliable engineering." },
    ],
  },
  games: {
    title: "Games",
    intro: "Our worlds are built for players who want to live a story, not just play one.",
    okapTitle: "OKAP CITY RP",
    okapStatus: "Roleplay world",
    okapText: "OKAP CITY RP is a city roleplay universe where citizens, officials and responders share one living city. Choose a path in government, justice, law enforcement, emergency medicine or the military.",
    factionsTitle: "Factions",
    factionsIntro: "Six core factions shape life in OKAP CITY.",
    factions: {
      presidency: { name: "Presidency", d: "National leadership, policy and public affairs." },
      justice: { name: "Justice", d: "Courts, law and the administration of justice." },
      fbi: { name: "FBI", d: "Federal investigations and serious-crime response." },
      police: { name: "Police", d: "Patrol, public safety and day-to-day law enforcement." },
      ems: { name: "EMS", d: "Emergency medical services and rescue." },
      military: { name: "Military", d: "Defence, security and national protection." },
    },
  },
  apps: {
    title: "Applications",
    intro: "Software built to run and grow digital communities.",
    name: "CityCore Admin",
    status: "Administration application",
    text: "CityCore Admin is WOOBENS STUDIO's administration application for city roleplay communities, designed to give staff a clear, organised control centre.",
    featuresTitle: "Designed for staff",
    features: [
      { t: "Clear overview", d: "A focused dashboard for city operations." },
      { t: "Organised workflows", d: "Structure for staff and faction management." },
      { t: "Modern interface", d: "Fast, readable and consistent design." },
      { t: "Built for cities", d: "Made with roleplay communities in mind." },
    ],
  },
  gallery: {
    title: "Gallery",
    intro: "Official branding and OKAP CITY RP reference visuals.",
    branding: "Branding",
    okap: "OKAP CITY RP",
    captions: { logo: "WOOBENS STUDIO logo", cityCore: "CityCore Admin logo", okapKey: "OKAP CITY RP key art", presidency: "Presidency", justice: "Justice", fbi: "FBI", police: "Police", ems: "EMS", military: "Military", scene1: "Police scene 01", scene2: "Police scene 02", scene3: "Police scene 03", airport: "Airport security" },
  },
  news: {
    title: "News",
    intro: "Studio announcements.",
    items: [
      { date: "2026-11", t: "WOOBENS STUDIO website launches", d: "Our official website is live in four languages." },
      { t: "OKAP CITY RP visuals published", date: "2026-11", d: "Concept and reference visuals for all six factions are now in the gallery." },
      { t: "CityCore Admin identity revealed", date: "2026-11", d: "The CityCore Admin logo joins the WOOBENS STUDIO family." },
    ],
  },
  team: {
    title: "Team",
    intro: "The disciplines behind WOOBENS STUDIO.",
    roles: [
      { t: "Creative direction", d: "Vision, worldbuilding and brand." },
      { t: "Game design", d: "Systems, factions and player experience." },
      { t: "Engineering", d: "Web, tools and game-side technology." },
      { t: "Community & moderation", d: "Player support and fair play." },
    ],
    note: "Team member profiles will be published soon.",
  },
  careers: {
    title: "Careers",
    intro: "Help us build the future of digital worlds.",
    roles: [
      { t: "Developers", d: "Web and game-side scripting." },
      { t: "Designers", d: "UI, branding and visual design." },
      { t: "Community staff", d: "Moderators and faction leaders." },
      { t: "Translators", d: "Help us serve players in more languages." },
    ],
    how: "How to apply",
    howText: "Use the contact page to tell us about yourself and the role you're interested in.",
  },
  contact: {
    title: "Contact",
    intro: "Questions, partnerships or applications — send us a message.",
    name: "Your name",
    email: "Your email",
    message: "Message",
    send: "Send message",
    unavailable: "Direct messaging is not yet enabled on this website. Official contact channels will be announced soon.",
    sent: "Your mail app should open with your message.",
  },
  footer: { rights: "All rights reserved.", disclaimer: "OKAP CITY RP visuals are concept/reference images, not verified gameplay.", explore: "Explore" },
};

const fr: Dict = {
  nav: { home: "Accueil", about: "À propos", games: "Jeux", apps: "Applications", gallery: "Galerie", news: "Actualités", team: "Équipe", careers: "Carrières", contact: "Contact" },
  slogan: "Construire le futur des mondes numériques",
  concept: "Visuel conceptuel",
  conceptNote: "Visuels de référence et conceptuels — non vérifiés comme gameplay réel sauf mention contraire.",
  learn: "En savoir plus",
  viewGallery: "Voir la galerie",
  close: "Fermer",
  home: {
    kicker: "Site officiel du studio",
    intro: "WOOBENS STUDIO crée des mondes de jeu de rôle immersifs et les outils qui les font vivre.",
    cta1: "Découvrir nos jeux",
    cta2: "Découvrir CityCore Admin",
    featured: "Monde à l'honneur : OKAP CITY RP",
    featuredIntro: "Un univers de jeu de rôle urbain avec des factions gouvernementales, judiciaires, de sécurité, médicales et militaires.",
    pillars: "Ce que nous créons",
    items: [
      { t: "Mondes de jeu de rôle", d: "Des villes persistantes avec des factions et des histoires riches." },
      { t: "Outils communautaires", d: "Des applications d'administration pour organiser les communautés." },
      { t: "Expériences numériques", d: "Des interfaces modernes et soignées pour joueurs et staff." },
    ],
  },
  about: {
    title: "À propos de WOOBENS STUDIO",
    intro: "Un studio numérique qui crée des mondes, des communautés et la technologie qui les soutient.",
    p1: "WOOBENS STUDIO est un studio indépendant axé sur les expériences de jeu de rôle immersives et les logiciels de gestion de communauté.",
    p2: "Nos projets phares sont OKAP CITY RP, un monde de jeu de rôle urbain, et CityCore Admin, une application d'administration pour les communautés urbaines.",
    mission: "Notre mission",
    missionText: "Construire le futur des mondes numériques, là où créativité, communauté et technologie se rencontrent.",
    values: [
      { t: "Immersion", d: "Chaque détail sert l'histoire des joueurs." },
      { t: "Communauté", d: "Nous créons avec et pour ceux qui jouent." },
      { t: "Savoir-faire", d: "Un design premium et une ingénierie fiable." },
    ],
  },
  games: {
    title: "Jeux",
    intro: "Nos mondes sont conçus pour ceux qui veulent vivre une histoire, pas seulement y jouer.",
    okapTitle: "OKAP CITY RP",
    okapStatus: "Monde de jeu de rôle",
    okapText: "OKAP CITY RP est un univers de jeu de rôle urbain où citoyens, officiels et secouristes partagent une même ville vivante. Choisissez une voie : gouvernement, justice, forces de l'ordre, médecine d'urgence ou armée.",
    factionsTitle: "Factions",
    factionsIntro: "Six factions principales façonnent la vie à OKAP CITY.",
    factions: {
      presidency: { name: "Présidence", d: "Direction nationale, politique et affaires publiques." },
      justice: { name: "Justice", d: "Tribunaux, droit et administration de la justice." },
      fbi: { name: "FBI", d: "Enquêtes fédérales et lutte contre le crime grave." },
      police: { name: "Police", d: "Patrouille, sécurité publique et maintien de l'ordre." },
      ems: { name: "EMS", d: "Services médicaux d'urgence et secours." },
      military: { name: "Armée", d: "Défense, sécurité et protection nationale." },
    },
  },
  apps: {
    title: "Applications",
    intro: "Des logiciels conçus pour gérer et développer les communautés numériques.",
    name: "CityCore Admin",
    status: "Application d'administration",
    text: "CityCore Admin est l'application d'administration de WOOBENS STUDIO pour les communautés de jeu de rôle urbain, pensée pour offrir au staff un centre de contrôle clair et organisé.",
    featuresTitle: "Conçu pour le staff",
    features: [
      { t: "Vue d'ensemble claire", d: "Un tableau de bord centré sur les opérations de la ville." },
      { t: "Flux organisés", d: "Une structure pour la gestion du staff et des factions." },
      { t: "Interface moderne", d: "Un design rapide, lisible et cohérent." },
      { t: "Pensé pour les villes", d: "Créé pour les communautés de jeu de rôle." },
    ],
  },
  gallery: {
    title: "Galerie",
    intro: "Identité officielle et visuels de référence d'OKAP CITY RP.",
    branding: "Identité",
    okap: "OKAP CITY RP",
    captions: { logo: "Logo WOOBENS STUDIO", cityCore: "Logo CityCore Admin", okapKey: "Visuel principal OKAP CITY RP", presidency: "Présidence", justice: "Justice", fbi: "FBI", police: "Police", ems: "EMS", military: "Armée", scene1: "Scène de police 01", scene2: "Scène de police 02", scene3: "Scène de police 03", airport: "Sécurité aéroportuaire" },
  },
  news: {
    title: "Actualités",
    intro: "Annonces du studio.",
    items: [
      { date: "2026-11", t: "Lancement du site WOOBENS STUDIO", d: "Notre site officiel est en ligne en quatre langues." },
      { date: "2026-11", t: "Visuels OKAP CITY RP publiés", d: "Des visuels conceptuels et de référence des six factions sont dans la galerie." },
      { date: "2026-11", t: "Identité CityCore Admin dévoilée", d: "Le logo CityCore Admin rejoint la famille WOOBENS STUDIO." },
    ],
  },
  team: {
    title: "Équipe",
    intro: "Les disciplines derrière WOOBENS STUDIO.",
    roles: [
      { t: "Direction créative", d: "Vision, univers et marque." },
      { t: "Game design", d: "Systèmes, factions et expérience joueur." },
      { t: "Ingénierie", d: "Web, outils et technologie côté jeu." },
      { t: "Communauté et modération", d: "Support joueurs et fair-play." },
    ],
    note: "Les profils des membres seront publiés prochainement.",
  },
  careers: {
    title: "Carrières",
    intro: "Aidez-nous à construire le futur des mondes numériques.",
    roles: [
      { t: "Développeurs", d: "Web et scripts côté jeu." },
      { t: "Designers", d: "UI, identité et design visuel." },
      { t: "Staff communautaire", d: "Modérateurs et chefs de faction." },
      { t: "Traducteurs", d: "Aidez-nous à servir les joueurs en plus de langues." },
    ],
    how: "Comment postuler",
    howText: "Utilisez la page Contact pour vous présenter et indiquer le poste qui vous intéresse.",
  },
  contact: {
    title: "Contact",
    intro: "Questions, partenariats ou candidatures — envoyez-nous un message.",
    name: "Votre nom",
    email: "Votre e-mail",
    message: "Message",
    send: "Envoyer le message",
    unavailable: "La messagerie directe n'est pas encore activée sur ce site. Les canaux de contact officiels seront annoncés prochainement.",
    sent: "Votre application mail devrait s'ouvrir avec votre message.",
  },
  footer: { rights: "Tous droits réservés.", disclaimer: "Les visuels OKAP CITY RP sont des images conceptuelles/de référence, non vérifiées comme gameplay.", explore: "Explorer" },
};

const ht: Dict = {
  nav: { home: "Akèy", about: "Sou nou", games: "Jwèt", apps: "Aplikasyon", gallery: "Galri", news: "Nouvèl", team: "Ekip", careers: "Karyè", contact: "Kontak" },
  slogan: "Nou ap bati lavni mond dijital yo",
  concept: "Vizyèl konsèp",
  conceptNote: "Vizyèl referans ak konsèp — pa verifye kòm vrè gameplay sof si yo di sa.",
  learn: "Aprann plis",
  viewGallery: "Gade galri a",
  close: "Fèmen",
  home: {
    kicker: "Sit ofisyèl estidyo a",
    intro: "WOOBENS STUDIO kreye mond jwèt wòl ki mennen w anndan yo ansanm ak zouti ki fè yo mache.",
    cta1: "Dekouvri jwèt nou yo",
    cta2: "Rankontre CityCore Admin",
    featured: "Mond an vedèt: OKAP CITY RP",
    featuredIntro: "Yon inivè jwèt wòl vil ak faksyon gouvènman, jistis, sekirite, medikal ak militè.",
    pillars: "Sa nou bati",
    items: [
      { t: "Mond jwèt wòl", d: "Vil ki toujou egziste ak faksyon ak istwa pwofon." },
      { t: "Zouti pou kominote", d: "Aplikasyon administrasyon ki kenbe kominote yo òganize." },
      { t: "Eksperyans dijital", d: "Entèfas modèn ak pwòp pou jwè ak anplwaye." },
    ],
  },
  about: {
    title: "Sou WOOBENS STUDIO",
    intro: "Yon estidyo dijital ki kreye mond, kominote ak teknoloji ki dèyè yo.",
    p1: "WOOBENS STUDIO se yon estidyo endepandan ki konsantre sou eksperyans jwèt wòl ak lojisyèl jesyon kominote.",
    p2: "Pwojè prensipal nou yo se OKAP CITY RP, yon mond jwèt wòl vil, ak CityCore Admin, yon aplikasyon administrasyon pou kominote vil.",
    mission: "Misyon nou",
    missionText: "Bati lavni mond dijital yo, kote kreyativite, kominote ak teknoloji rankontre.",
    values: [
      { t: "Imèsyon", d: "Chak detay sèvi istwa jwè yo rakonte." },
      { t: "Kominote", d: "Nou bati ak pou moun k ap jwe yo." },
      { t: "Metye", d: "Konsepsyon premye klas ak jeni serye." },
    ],
  },
  games: {
    title: "Jwèt",
    intro: "Mond nou yo fèt pou jwè ki vle viv yon istwa, pa sèlman jwe l.",
    okapTitle: "OKAP CITY RP",
    okapStatus: "Mond jwèt wòl",
    okapText: "OKAP CITY RP se yon inivè jwèt wòl vil kote sitwayen, ofisyèl ak sekouris pataje menm vil vivan an. Chwazi yon chemen: gouvènman, jistis, fòs lòd, medsin ijans oswa militè.",
    factionsTitle: "Faksyon",
    factionsIntro: "Sis faksyon prensipal fòme lavi nan OKAP CITY.",
    factions: {
      presidency: { name: "Prezidans", d: "Direksyon nasyonal, politik ak zafè piblik." },
      justice: { name: "Jistis", d: "Tribinal, lwa ak administrasyon jistis." },
      fbi: { name: "FBI", d: "Ankèt federal ak repons a gwo krim." },
      police: { name: "Lapolis", d: "Patwouy, sekirite piblik ak fòs lòd chak jou." },
      ems: { name: "EMS", d: "Sèvis medikal ijans ak sekou." },
      military: { name: "Militè", d: "Defans, sekirite ak pwoteksyon nasyonal." },
    },
  },
  apps: {
    title: "Aplikasyon",
    intro: "Lojisyèl ki fèt pou jere ak grandi kominote dijital.",
    name: "CityCore Admin",
    status: "Aplikasyon administrasyon",
    text: "CityCore Admin se aplikasyon administrasyon WOOBENS STUDIO pou kominote jwèt wòl vil, ki fèt pou ba anplwaye yon sant kontwòl klè e òganize.",
    featuresTitle: "Fèt pou anplwaye yo",
    features: [
      { t: "Vi jeneral klè", d: "Yon tablo bò ki konsantre sou operasyon vil la." },
      { t: "Travay òganize", d: "Estrikti pou jesyon anplwaye ak faksyon." },
      { t: "Entèfas modèn", d: "Konsepsyon rapid, lizib ak konsistan." },
      { t: "Fèt pou vil", d: "Kreye pou kominote jwèt wòl." },
    ],
  },
  gallery: {
    title: "Galri",
    intro: "Idantite ofisyèl ak vizyèl referans OKAP CITY RP.",
    branding: "Idantite",
    okap: "OKAP CITY RP",
    captions: { logo: "Logo WOOBENS STUDIO", cityCore: "Logo CityCore Admin", okapKey: "Imaj prensipal OKAP CITY RP", presidency: "Prezidans", justice: "Jistis", fbi: "FBI", police: "Lapolis", ems: "EMS", military: "Militè", scene1: "Sèn lapolis 01", scene2: "Sèn lapolis 02", scene3: "Sèn lapolis 03", airport: "Sekirite ayewopò" },
  },
  news: {
    title: "Nouvèl",
    intro: "Anons estidyo a.",
    items: [
      { date: "2026-11", t: "Sit WOOBENS STUDIO a lanse", d: "Sit ofisyèl nou an disponib nan kat lang." },
      { date: "2026-11", t: "Vizyèl OKAP CITY RP pibliye", d: "Vizyèl konsèp ak referans pou sis faksyon yo nan galri a." },
      { date: "2026-11", t: "Idantite CityCore Admin devwale", d: "Logo CityCore Admin antre nan fanmi WOOBENS STUDIO." },
    ],
  },
  team: {
    title: "Ekip",
    intro: "Disiplin ki dèyè WOOBENS STUDIO.",
    roles: [
      { t: "Direksyon kreyatif", d: "Vizyon, mond ak mak." },
      { t: "Konsepsyon jwèt", d: "Sistèm, faksyon ak eksperyans jwè." },
      { t: "Jeni", d: "Web, zouti ak teknoloji jwèt." },
      { t: "Kominote ak moderasyon", d: "Sipò jwè ak jwèt jis." },
    ],
    note: "Pwofil manm ekip yo ap pibliye talè.",
  },
  careers: {
    title: "Karyè",
    intro: "Ede nou bati lavni mond dijital yo.",
    roles: [
      { t: "Devlopè", d: "Web ak skript pou jwèt." },
      { t: "Konsèptè", d: "UI, idantite ak konsepsyon vizyèl." },
      { t: "Anplwaye kominote", d: "Modatè ak chèf faksyon." },
      { t: "Tradiktè", d: "Ede nou sèvi jwè nan plis lang." },
    ],
    how: "Kijan pou aplike",
    howText: "Sèvi ak paj Kontak la pou pale nou de ou ak pozisyon ki enterese w.",
  },
  contact: {
    title: "Kontak",
    intro: "Kesyon, patenarya oswa aplikasyon — voye yon mesaj ba nou.",
    name: "Non ou",
    email: "Imèl ou",
    message: "Mesaj",
    send: "Voye mesaj",
    unavailable: "Mesaj dirèk poko aktive sou sit sa a. Nou pral anonse kanal kontak ofisyèl yo talè.",
    sent: "Aplikasyon imèl ou a ta dwe louvri ak mesaj ou a.",
  },
  footer: { rights: "Tout dwa rezève.", disclaimer: "Vizyèl OKAP CITY RP yo se imaj konsèp/referans, pa gameplay verifye.", explore: "Eksplore" },
};

const ar: Dict = {
  nav: { home: "الرئيسية", about: "من نحن", games: "الألعاب", apps: "التطبيقات", gallery: "المعرض", news: "الأخبار", team: "الفريق", careers: "الوظائف", contact: "اتصل بنا" },
  slogan: "نبني مستقبل العوالم الرقمية",
  concept: "تصور مفاهيمي",
  conceptNote: "صور مرجعية ومفاهيمية — غير موثّقة كلعب فعلي ما لم يُذكر خلاف ذلك.",
  learn: "اعرف المزيد",
  viewGallery: "عرض المعرض",
  close: "إغلاق",
  home: {
    kicker: "الموقع الرسمي للاستوديو",
    intro: "يصمّم WOOBENS STUDIO عوالم لعب أدوار غامرة والأدوات التي تديرها.",
    cta1: "استكشف ألعابنا",
    cta2: "تعرّف على CityCore Admin",
    featured: "العالم المميز: OKAP CITY RP",
    featuredIntro: "عالم لعب أدوار مدني يضم فصائل الحكومة والعدالة والأمن والطب والجيش.",
    pillars: "ما نبنيه",
    items: [
      { t: "عوالم لعب الأدوار", d: "مدن مستمرة بفصائل وقصص عميقة." },
      { t: "أدوات للمجتمعات", d: "تطبيقات إدارية تُبقي المجتمعات منظمة." },
      { t: "تجارب رقمية", d: "واجهات حديثة وأنيقة للاعبين والمشرفين." },
    ],
  },
  about: {
    title: "عن WOOBENS STUDIO",
    intro: "استوديو رقمي يصنع العوالم والمجتمعات والتقنية التي تقف خلفها.",
    p1: "WOOBENS STUDIO استوديو مستقل يركّز على تجارب لعب الأدوار الغامرة وبرمجيات إدارة المجتمعات.",
    p2: "مشروعانا الرئيسيان هما OKAP CITY RP، عالم لعب أدوار مدني، وCityCore Admin، تطبيق إداري لمجتمعات المدن.",
    mission: "مهمتنا",
    missionText: "بناء مستقبل العوالم الرقمية حيث يلتقي الإبداع والمجتمع والتقنية.",
    values: [
      { t: "الانغماس", d: "كل تفصيل يخدم القصة التي يرويها اللاعبون." },
      { t: "المجتمع", d: "نبني مع اللاعبين ومن أجلهم." },
      { t: "الإتقان", d: "تصميم فاخر وهندسة موثوقة." },
    ],
  },
  games: {
    title: "الألعاب",
    intro: "عوالمنا مصممة للاعبين الذين يريدون عيش قصة لا مجرد لعبها.",
    okapTitle: "OKAP CITY RP",
    okapStatus: "عالم لعب أدوار",
    okapText: "OKAP CITY RP عالم لعب أدوار مدني يتشارك فيه المواطنون والمسؤولون وفرق الإنقاذ مدينة حيّة واحدة. اختر مسارك: الحكومة أو العدالة أو إنفاذ القانون أو الطب الطارئ أو الجيش.",
    factionsTitle: "الفصائل",
    factionsIntro: "ست فصائل رئيسية تشكّل الحياة في OKAP CITY.",
    factions: {
      presidency: { name: "الرئاسة", d: "القيادة الوطنية والسياسات والشؤون العامة." },
      justice: { name: "العدالة", d: "المحاكم والقانون وإدارة العدالة." },
      fbi: { name: "FBI", d: "التحقيقات الفيدرالية ومكافحة الجرائم الخطيرة." },
      police: { name: "الشرطة", d: "الدوريات والأمن العام وإنفاذ القانون اليومي." },
      ems: { name: "الإسعاف", d: "الخدمات الطبية الطارئة والإنقاذ." },
      military: { name: "الجيش", d: "الدفاع والأمن والحماية الوطنية." },
    },
  },
  apps: {
    title: "التطبيقات",
    intro: "برمجيات مصممة لإدارة المجتمعات الرقمية وتنميتها.",
    name: "CityCore Admin",
    status: "تطبيق إداري",
    text: "CityCore Admin هو تطبيق WOOBENS STUDIO الإداري لمجتمعات لعب الأدوار المدنية، صُمم ليمنح المشرفين مركز تحكم واضحًا ومنظمًا.",
    featuresTitle: "مصمم للمشرفين",
    features: [
      { t: "نظرة عامة واضحة", d: "لوحة تركّز على عمليات المدينة." },
      { t: "سير عمل منظم", d: "هيكلة لإدارة المشرفين والفصائل." },
      { t: "واجهة حديثة", d: "تصميم سريع ومقروء ومتسق." },
      { t: "مبني للمدن", d: "صُنع لمجتمعات لعب الأدوار." },
    ],
  },
  gallery: {
    title: "المعرض",
    intro: "الهوية الرسمية والصور المرجعية لـ OKAP CITY RP.",
    branding: "الهوية",
    okap: "OKAP CITY RP",
    captions: { logo: "شعار WOOBENS STUDIO", cityCore: "شعار CityCore Admin", okapKey: "الصورة الرئيسية لـ OKAP CITY RP", presidency: "الرئاسة", justice: "العدالة", fbi: "FBI", police: "الشرطة", ems: "الإسعاف", military: "الجيش", scene1: "مشهد الشرطة 01", scene2: "مشهد الشرطة 02", scene3: "مشهد الشرطة 03", airport: "أمن المطار" },
  },
  news: {
    title: "الأخبار",
    intro: "إعلانات الاستوديو.",
    items: [
      { date: "2026-11", t: "إطلاق موقع WOOBENS STUDIO", d: "موقعنا الرسمي متاح الآن بأربع لغات." },
      { date: "2026-11", t: "نشر صور OKAP CITY RP", d: "الصور المفاهيمية والمرجعية للفصائل الست متاحة في المعرض." },
      { date: "2026-11", t: "الكشف عن هوية CityCore Admin", d: "شعار CityCore Admin ينضم إلى عائلة WOOBENS STUDIO." },
    ],
  },
  team: {
    title: "الفريق",
    intro: "التخصصات التي تقف خلف WOOBENS STUDIO.",
    roles: [
      { t: "الإدارة الإبداعية", d: "الرؤية وبناء العالم والعلامة." },
      { t: "تصميم الألعاب", d: "الأنظمة والفصائل وتجربة اللاعب." },
      { t: "الهندسة", d: "الويب والأدوات وتقنيات اللعبة." },
      { t: "المجتمع والإشراف", d: "دعم اللاعبين واللعب النزيه." },
    ],
    note: "ستُنشر ملفات أعضاء الفريق قريبًا.",
  },
  careers: {
    title: "الوظائف",
    intro: "ساعدنا في بناء مستقبل العوالم الرقمية.",
    roles: [
      { t: "المطورون", d: "الويب والبرمجة داخل اللعبة." },
      { t: "المصممون", d: "الواجهات والهوية والتصميم البصري." },
      { t: "فريق المجتمع", d: "المشرفون وقادة الفصائل." },
      { t: "المترجمون", d: "ساعدنا في خدمة اللاعبين بلغات أكثر." },
    ],
    how: "كيفية التقديم",
    howText: "استخدم صفحة اتصل بنا لتعريفنا بنفسك والدور الذي يهمك.",
  },
  contact: {
    title: "اتصل بنا",
    intro: "أسئلة أو شراكات أو طلبات توظيف — أرسل لنا رسالة.",
    name: "اسمك",
    email: "بريدك الإلكتروني",
    message: "الرسالة",
    send: "إرسال الرسالة",
    unavailable: "المراسلة المباشرة غير مفعّلة بعد على هذا الموقع. سيتم الإعلان عن قنوات التواصل الرسمية قريبًا.",
    sent: "يجب أن يفتح تطبيق البريد لديك مع رسالتك.",
  },
  footer: { rights: "جميع الحقوق محفوظة.", disclaimer: "صور OKAP CITY RP صور مفاهيمية/مرجعية وليست لعبًا فعليًا موثقًا.", explore: "استكشف" },
};

export const dictionaries: Record<Lang, Dict> = { en, fr, ht, ar };
