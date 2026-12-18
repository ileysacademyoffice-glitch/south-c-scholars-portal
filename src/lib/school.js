import { resolveMedia } from "./media.js";

export const SCHOOL = {
  name: "ILEYS Academy Integrated School",
  short: "ILEYS Academy",
  motto: "Excellence through Islam and Discipline",
  vision: "To transform the society through holistic quality education.",
  mission: "To develop responsible and engaged learners.",
  values: ["Love", "Responsibility", "Respect", "Unity", "Peace", "Dignity", "Patriotism", "Social Justice"],
  address: "Akiba 2 Estate, South C, Nairobi, Kenya",
  landmark: "Near Masjid Noor, South C",
  phones: [
    { label: "Primary", display: "+254 110 666 412", tel: "+254110666412" },
    { label: "Alternative", display: "+254 716 888 115", tel: "+254716888115" },
  ],
  whatsapp: "254110666412",
  email: "ileysacademy.office@gmail.com",
  officeHours: "Monday to Friday, 8:00 AM – 4:00 PM",
  schoolHours: "Monday to Friday, reporting 6:30 AM, dismissal 4:00 PM",
  // Pin on the school itself. Once the school's Google Business listing exists, paste its
  // "Embed a map" src URL into mapEmbedUrl for an exact pin.
  mapQuery: "ILEYS Academy Integrated School, Akiba 2 Estate, South C, Nairobi",
  mapEmbedUrl: "",
  siteUrl: ((typeof import.meta !== "undefined" && import.meta.env?.VITE_SITE_URL) || "").replace(/\/+$/, ""),
  social: ["https://vm.tiktok.com/ZMDrffKob/", "https://www.instagram.com/ileysacademy.office"],
  established: 2024,
};

const F = "https://base44.app/api/apps/6b1f9ca238d4f4f060edd905/files/mp/public/6b1f9ca238d4f4f060edd905/";
const r = resolveMedia;
export const ASSETS = {
  logo: r(F + "be0b3b1081128202de3615db35363782_logo.jpeg"),
  campus: r(F + "6c27b597ed9322d28ce6f0984ac38353_campus.jpeg"),
  bus: r(F + "120eba70aba8660cf1bb2ac1f221242b_WhatsAppImage2026-12-14at154012.jpeg"),
  corridor: r(F + "d51159d43879bbe60498f628bc340572_corridor.jpeg"),
  quranClass: r(F + "e2a4e9995ebba3c032ce3b8ac2e711d1_WhatsAppImage2026-12-14at121150.jpeg"),
  assessment: r(F + "62d9535e93cba5078bc136e1d0c59523_WhatsAppImage2026-12-14at121149.jpeg"),
  assemblyTrip: r(F + "0cc8c47fb89eec6bf513ba15c2004bc0_WhatsAppImage2026-12-14at154123.jpeg"),
  graduation: r(F + "017bac0a682a81a5e9febc810fb48d6f_WhatsAppImage2026-12-14at1211501.jpeg"),
  director: r(F + "340b9c03e5a0acb4e097a1af6b1fb0c8_director.jpeg"),
  principal: r(F + "9bbe2435d2c2000380c07b56614f78a8_principal.jpeg"),
  brochure: r(F + "5836cb8b2f5bacc1503045a72ec36ac2_ILEYS_Academy_Brochure_2026.pdf"),
  labFilm: r("https://media.base44.com/videos/public/6b1f9ca238d4f4f060edd905/edb27524dbe20d1c74c563759e03c11e_Computer_Lab_Hero.mp4"),
};

// Media showing identifiable learners that is built into the site rather than published from the
// Content table. It stays hidden until the school holds written website consent for it
// (record it under Admin > Media consents), then set the flag to true. Better still: upload the
// photo as a Content item linked to its consent record, which can then be unpublished at any time.
export const MEDIA_CONSENT = {
  schoolBus: false,
  labFilm: false,
};

// Term dates for the Admissions page: { term: "Term 1", opens: "5 January 2026", closes: "3 April 2026" }.
// Leave empty until the office confirms the calendar.
export const TERMS = [];

export const LEADERS = [
  { name: "Dr Ilyas Sheikh", role: "Director", photo: ASSETS.director },
  { name: "Mr Evans Mwembe", role: "Principal", photo: ASSETS.principal },
];

export const waLink = (text = "Assalamu alaikum, I would like to enquire about admission at ILEYS Academy.") =>
  `https://wa.me/${SCHOOL.whatsapp}?text=${encodeURIComponent(text)}`;

export const directionsUrl = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SCHOOL.mapQuery)}`;

export const NAV = [
  { to: "/about", label: "About" },
  { to: "/academics", label: "Academics" },
  { to: "/admissions", label: "Admissions" },
  { to: "/fees", label: "Fees" },
  { to: "/campus-life", label: "Campus Life" },
  { to: "/news", label: "News" },
  { to: "/contact", label: "Contact" },
];