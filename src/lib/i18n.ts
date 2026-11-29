export type Lang = "en" | "fr" | "ht" | "ar";

export const LANGS: { code: Lang; label: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "English", dir: "ltr" },
  { code: "fr", label: "Français", dir: "ltr" },
  { code: "ht", label: "Kreyòl", dir: "ltr" },
  { code: "ar", label: "العربية", dir: "rtl" },
];

export const SLOGAN_EN = "Building the Future of Digital Worlds";

export interface Dict {
  nav: { home: string; about: string; games: string; apps: string; gallery: string; news: string; team: string; careers: string; contact: string };
  slogan: string;
  concept: string;
  conceptNote: string;
  learn: string;
  viewGallery: string;
  close: string;
  home: { kicker: string; intro: string; cta1: string; cta2: string; featured: string; featuredIntro: string };
  about: { title: string; intro: string; p1: string; mission: string; missionText: string };
  games: { title: string; intro: string; okapTitle: string; okapStatus: string; okapText: string; factionsTitle: string; factionsIntro: string; factions: Record<string, string> };
  apps: { title: string; intro: string; name: string; status: string; text: string };
  gallery: { title: string; intro: string; branding: string; okap: string; captions: Record<string, string> };
  news: { title: string; intro: string; empty: string };
  team: { title: string; intro: string; empty: string };
  careers: { title: string; intro: string; empty: string; how: string; howText: string };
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
  home: { kicker: "Official studio website", intro: "The official home of WOOBENS STUDIO, OKAP CITY RP and CityCore Admin.", cta1: "Explore our games", cta2: "CityCore Admin", featured: "OKAP CITY RP", featuredIntro: "A roleplay project featuring government, justice, law enforcement, emergency medical and military factions." },
  about: { title: "About WOOBENS STUDIO", intro: "Building the Future of Digital Worlds.", p1: "WOOBENS STUDIO is the studio behind OKAP CITY RP and CityCore Admin. More information about the studio will be published here.", mission: "Our slogan", missionText: "Building the Future of Digital Worlds" },
  games: { title: "Games", intro: "Our roleplay projects.", okapTitle: "OKAP CITY RP", okapStatus: "Roleplay project", okapText: "OKAP CITY RP (OKAP CITY Roleplay) is a city roleplay project. The visuals below present its factions as reference and concept images.", factionsTitle: "Factions", factionsIntro: "Factions shown in our reference visuals.", factions: { presidency: "Presidency", justice: "Justice", fbi: "FBI", police: "Police", ems: "EMS", military: "Military" } },
  apps: { title: "Applications", intro: "Applications from WOOBENS STUDIO.", name: "CityCore Admin", status: "Application", text: "CityCore Admin is an application by WOOBENS STUDIO. Detailed information will be published once it is confirmed." },
  gallery: {
    title: "Gallery",
    intro: "Official branding and OKAP CITY RP reference visuals.",
    branding: "Branding",
    okap: "OKAP CITY RP",
    captions: { logo: "WOOBENS STUDIO logo", cityCore: "CityCore Admin logo", okapKey: "OKAP CITY RP key art", presidency: "Presidency", justice: "Justice", fbi: "FBI", police: "Police", ems: "EMS", military: "Military", scene1: "Police scene 01", scene2: "Police scene 02", scene3: "Police scene 03", airport: "Airport security" },
  },
  news: { title: "News", intro: "Studio announcements.", empty: "No announcements yet. Official news will appear here." },
  team: { title: "Team", intro: "The people behind WOOBENS STUDIO.", empty: "Team information will be published here once it is confirmed." },
  careers: { title: "Careers", intro: "Interested in working with WOOBENS STUDIO?", empty: "No positions are listed at the moment.", how: "Get in touch", howText: "You can introduce yourself through the contact page once it is enabled." },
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
  home: { kicker: "Site officiel du studio", intro: "Le site officiel de WOOBENS STUDIO, OKAP CITY RP et CityCore Admin.", cta1: "Découvrir nos jeux", cta2: "CityCore Admin", featured: "OKAP CITY RP", featuredIntro: "Un projet de jeu de rôle avec des factions gouvernementales, judiciaires, de maintien de l'ordre, médicales d'urgence et militaires." },
  about: { title: "À propos de WOOBENS STUDIO", intro: "Construire le futur des mondes numériques.", p1: "WOOBENS STUDIO est le studio derrière OKAP CITY RP et CityCore Admin. Plus d'informations sur le studio seront publiées ici.", mission: "Notre slogan", missionText: "Building the Future of Digital Worlds" },
  games: { title: "Jeux", intro: "Nos projets de jeu de rôle.", okapTitle: "OKAP CITY RP", okapStatus: "Projet de jeu de rôle", okapText: "OKAP CITY RP (OKAP CITY Roleplay) est un projet de jeu de rôle urbain. Les visuels ci-dessous présentent ses factions sous forme d'images de référence et conceptuelles.", factionsTitle: "Factions", factionsIntro: "Factions présentées dans nos visuels de référence.", factions: { presidency: "Présidence", justice: "Justice", fbi: "FBI", police: "Police", ems: "EMS", military: "Armée" } },
  apps: { title: "Applications", intro: "Les applications de WOOBENS STUDIO.", name: "CityCore Admin", status: "Application", text: "CityCore Admin est une application de WOOBENS STUDIO. Les informations détaillées seront publiées une fois confirmées." },
  gallery: {
    title: "Galerie",
    intro: "Identité officielle et visuels de référence d'OKAP CITY RP.",
    branding: "Identité",
    okap: "OKAP CITY RP",
    captions: { logo: "Logo WOOBENS STUDIO", cityCore: "Logo CityCore Admin", okapKey: "Visuel principal OKAP CITY RP", presidency: "Présidence", justice: "Justice", fbi: "FBI", police: "Police", ems: "EMS", military: "Armée", scene1: "Scène de police 01", scene2: "Scène de police 02", scene3: "Scène de police 03", airport: "Sécurité aéroportuaire" },
  },
  news: { title: "Actualités", intro: "Annonces du studio.", empty: "Aucune annonce pour le moment. Les actualités officielles apparaîtront ici." },
  team: { title: "Équipe", intro: "Les personnes derrière WOOBENS STUDIO.", empty: "Les informations sur l'équipe seront publiées ici une fois confirmées." },
  careers: { title: "Carrières", intro: "Envie de travailler avec WOOBENS STUDIO ?", empty: "Aucun poste n'est listé pour le moment.", how: "Nous contacter", howText: "Vous pourrez vous présenter via la page Contact dès qu'elle sera activée." },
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
  home: { kicker: "Sit ofisyèl estidyo a", intro: "Kay ofisyèl WOOBENS STUDIO, OKAP CITY RP ak CityCore Admin.", cta1: "Dekouvri jwèt nou yo", cta2: "CityCore Admin", featured: "OKAP CITY RP", featuredIntro: "Yon pwojè jwèt wòl ak faksyon gouvènman, jistis, fòs lòd, medikal ijans ak militè." },
  about: { title: "Sou WOOBENS STUDIO", intro: "Nou ap bati lavni mond dijital yo.", p1: "WOOBENS STUDIO se estidyo ki dèyè OKAP CITY RP ak CityCore Admin. Nou pral pibliye plis enfòmasyon sou estidyo a isit la.", mission: "Slogan nou", missionText: "Building the Future of Digital Worlds" },
  games: { title: "Jwèt", intro: "Pwojè jwèt wòl nou yo.", okapTitle: "OKAP CITY RP", okapStatus: "Pwojè jwèt wòl", okapText: "OKAP CITY RP (OKAP CITY Roleplay) se yon pwojè jwèt wòl vil. Vizyèl ki anba yo prezante faksyon li yo kòm imaj referans ak konsèp.", factionsTitle: "Faksyon", factionsIntro: "Faksyon ki parèt nan vizyèl referans nou yo.", factions: { presidency: "Prezidans", justice: "Jistis", fbi: "FBI", police: "Lapolis", ems: "EMS", military: "Militè" } },
  apps: { title: "Aplikasyon", intro: "Aplikasyon WOOBENS STUDIO yo.", name: "CityCore Admin", status: "Aplikasyon", text: "CityCore Admin se yon aplikasyon WOOBENS STUDIO. Nou pral pibliye enfòmasyon detaye yo le yo konfime." },
  gallery: {
    title: "Galri",
    intro: "Idantite ofisyèl ak vizyèl referans OKAP CITY RP.",
    branding: "Idantite",
    okap: "OKAP CITY RP",
    captions: { logo: "Logo WOOBENS STUDIO", cityCore: "Logo CityCore Admin", okapKey: "Imaj prensipal OKAP CITY RP", presidency: "Prezidans", justice: "Jistis", fbi: "FBI", police: "Lapolis", ems: "EMS", military: "Militè", scene1: "Sèn lapolis 01", scene2: "Sèn lapolis 02", scene3: "Sèn lapolis 03", airport: "Sekirite ayewopò" },
  },
  news: { title: "Nouvèl", intro: "Anons estidyo a.", empty: "Poko gen anons. Nouvèl ofisyèl yo ap parèt isit la." },
  team: { title: "Ekip", intro: "Moun ki dèyè WOOBENS STUDIO.", empty: "Nou pral pibliye enfòmasyon sou ekip la isit la le yo konfime." },
  careers: { title: "Karyè", intro: "Ou enterese travay ak WOOBENS STUDIO?", empty: "Pa gen pozisyon ki liste pou kounye a.", how: "Kontakte nou", howText: "Ou ap kapab prezante tèt ou atravè paj Kontak la le li aktive." },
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
  home: { kicker: "الموقع الرسمي للاستوديو", intro: "الموطن الرسمي لـ WOOBENS STUDIO وOKAP CITY RP وCityCore Admin.", cta1: "استكشف ألعابنا", cta2: "CityCore Admin", featured: "OKAP CITY RP", featuredIntro: "مشروع لعب أدوار يضم فصائل الحكومة والعدالة وإنفاذ القانون والطب الطارئ والجيش." },
  about: { title: "عن WOOBENS STUDIO", intro: "نبني مستقبل العوالم الرقمية.", p1: "WOOBENS STUDIO هو الاستوديو الذي يقف خلف OKAP CITY RP وCityCore Admin. سيتم نشر مزيد من المعلومات عن الاستوديو هنا.", mission: "شعارنا", missionText: "Building the Future of Digital Worlds" },
  games: { title: "الألعاب", intro: "مشاريع لعب الأدوار لدينا.", okapTitle: "OKAP CITY RP", okapStatus: "مشروع لعب أدوار", okapText: "OKAP CITY RP (OKAP CITY Roleplay) مشروع لعب أدوار مدني. تعرض الصور أدناه فصائله كصور مرجعية ومفاهيمية.", factionsTitle: "الفصائل", factionsIntro: "الفصائل الظاهرة في صورنا المرجعية.", factions: { presidency: "الرئاسة", justice: "العدالة", fbi: "FBI", police: "الشرطة", ems: "الإسعاف", military: "الجيش" } },
  apps: { title: "التطبيقات", intro: "تطبيقات WOOBENS STUDIO.", name: "CityCore Admin", status: "تطبيق", text: "CityCore Admin تطبيق من WOOBENS STUDIO. ستُنشر المعلومات التفصيلية بعد تأكيدها." },
  gallery: {
    title: "المعرض",
    intro: "الهوية الرسمية والصور المرجعية لـ OKAP CITY RP.",
    branding: "الهوية",
    okap: "OKAP CITY RP",
    captions: { logo: "شعار WOOBENS STUDIO", cityCore: "شعار CityCore Admin", okapKey: "الصورة الرئيسية لـ OKAP CITY RP", presidency: "الرئاسة", justice: "العدالة", fbi: "FBI", police: "الشرطة", ems: "الإسعاف", military: "الجيش", scene1: "مشهد الشرطة 01", scene2: "مشهد الشرطة 02", scene3: "مشهد الشرطة 03", airport: "أمن المطار" },
  },
  news: { title: "الأخبار", intro: "إعلانات الاستوديو.", empty: "لا توجد إعلانات بعد. ستظهر الأخبار الرسمية هنا." },
  team: { title: "الفريق", intro: "الأشخاص خلف WOOBENS STUDIO.", empty: "ستُنشر معلومات الفريق هنا بعد تأكيدها." },
  careers: { title: "الوظائف", intro: "هل تهتم بالعمل مع WOOBENS STUDIO؟", empty: "لا توجد وظائف معروضة حالياً.", how: "تواصل معنا", howText: "ستتمكن من تعريفنا بنفسك عبر صفحة اتصل بنا عند تفعيلها." },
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
