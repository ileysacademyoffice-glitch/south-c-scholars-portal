// AI-generated illustrative photography for subjects the school has not photographed
// yet. Always rendered through <Photo illustrative>, which labels it "Illustrative
// image"; never captioned as ILEYS Academy's campus, learners or staff.
// Pupils follow the official uniform guide: Somali learners only, in the uniform and at
// the age of their grade, shown at their activity rather than as portraits.
const M = "https://media.base44.com/images/public/6b1f9ca238d4f4f060edd905/";
export const ILLUSTRATIVE = {
  library: M + "b65a7c682570d30ca83d054422b35f51_generated_image.png", // Grade 5, cold-weather sweaters
  lab: M + "f669239ce4e4a37fcbb0226d6d4a78e5_generated_image.png", // Grade 5
  classroom: M + "a1022446cdc45abc672a70e1f488d2d0_generated_image.png", // Grade 3, striped midnight-blue ties
  quran: M + "4eeedc67792891a1f1bd9a8784d751bc_generated_image.png",
  madrasa: M + "10c5aa5d97333beeee9fb632fe685c7d_generated_image.png", // Grade 4, striped midnight-blue ties
  ict: M + "e11ca1d7aa8802e69656dbf20c0906dd_generated_image.png", // Grade 5, striped midnight-blue ties
  swim: M + "4f642d8cedfc555640b2f47cae07da08_generated_image.png",
  skate: M + "8539bd2aa3795c42ff60adf9d5f243f2_generated_image.png", // Girls' sportswear: striped skirt over tracksuit trousers
  football: M + "c8c1fe32809326d4fe3f8cf31a98e3d6_ileys-football-midnight-tracksuit.png", // Midnight-blue tracksuit, official back branding
  arrival: M + "f40de8b7d9acfade62fc8a346cd6609d_generated_image.png", // Grade 1
};

// The school's strongest photos of learners. They are looked up among the published
// photos, so unpublishing one (for example when consent is withdrawn) removes it everywhere.
const FEATURED = {
  gradRed: "732547f9252f52a79450a40d91304417_graduation-2026-0045.jpg",
  gradKG: "d2b1aadda23ad5aafc61622a4f076bde_graduation-2026-0053.jpg",
  kgCake: "19e8f3f0d6e05ffc8869250522831f29_graduation-2026-0050.jpg",
  election: "a5473f96ac86304eacbe7c739ac58b70_2026-4.jpeg",
  vote: "c26dd9b7f0a0aadc82bdf093142d54c5_2026-3.jpeg",
  trip: "0cc8c47fb89eec6bf513ba15c2004bc0_WhatsAppImage2026-12-14at154123.jpeg",
  quranClass: "e2a4e9995ebba3c032ce3b8ac2e711d1_WhatsAppImage2026-12-14at121150.jpeg",
};

// The page positions an admin can fill by choosing a "Photo slot" on a published photo (Content.slot).
// A real photo in a slot replaces the labelled illustration there, and its badge disappears.
export const SLOTS = [
  ["home-hero", "Home: main hero photo"],
  ["home-second", "Home: second hero photo"],
  ["world-academics", "Home: Academics card"],
  ["quran-class", "Qur'an lesson (Home card, Academics, day story)"],
  ["student-life", "Home: Student Life card"],
  ["science-lab", "Science laboratory (Campus Life, day story)"],
  ["ict-lab", "ICT laboratory (Campus Life)"],
  ["swimming", "Swimming (Home, Campus Life)"],
  ["skating", "Skating (Campus Life)"],
  ["academics-hero", "Academics page hero"],
  ["about-band", "About page wide photo"],
  ["admissions-side", "Admissions page photo"],
  ["campus-hero", "Campus Life page hero"],
  ["school-bus", "School bus (day story)"],
  ["day-finale", "Day story finale (graduation)"],
];

// What a slot shows while no real photo is published. Keep in step with the pages that use the slot.
export const SLOT_FALLBACK = {
  "home-hero": "Campus photo",
  "home-second": "Any published photo, else AI illustration",
  "world-academics": "Campus photo",
  "quran-class": "AI illustration",
  "student-life": "AI illustration",
  "science-lab": "AI illustration",
  "ict-lab": "AI illustration",
  "swimming": "AI illustration",
  "skating": "AI illustration",
  "academics-hero": "Any published photo, else AI illustration",
  "about-band": "Any published photo, else AI illustration",
  "admissions-side": "Any published photo, else AI illustration",
  "campus-hero": "AI illustration",
  "school-bus": "AI illustration",
  "day-finale": "Section hidden",
};

// Photos published before slots existed are still matched by file name (FEATURED) in these slots.
// Keep in step with the realOr()/featured() calls on the pages.
export const SLOT_LEGACY = {
  "home-hero": ["gradKG", "gradRed"],
  "quran-class": ["quranClass"],
  "student-life": ["election", "vote", "trip", "kgCake"],
  "campus-hero": ["trip", "gradKG", "gradRed"],
  "day-finale": ["gradRed", "kgCake"],
};

// A published photo is found by its slot first, then (for photos uploaded before slots existed)
// by the original file name in FEATURED.
const matches = (photo, key) => photo.slot === key || Boolean(FEATURED[key] && photo.image_url?.endsWith(FEATURED[key]));

export const featured = (photos, key) => photos.find((p) => matches(p, key)) ?? null;

// Published photos, preferred keys first, skipping any already shown on the page.
export function pickPhotos(photos, keys, exclude = [], count = 3) {
  const seen = new Set(exclude);
  const rank = (p) => {
    const i = keys.findIndex((k) => matches(p, k));
    return i === -1 ? keys.length : i;
  };
  return photos
    .filter((p) => {
      if (!p.image_url || seen.has(p.image_url)) return false;
      seen.add(p.image_url);
      return true;
    })
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, count);
}

// A real published photo for one of the named subjects, or the labelled illustration when the
// school has not published one yet. Returns { src, alt, illustrative } ready for <Photo>.
export function realOr(photos, keys, fallback, exclude = []) {
  for (const k of keys) {
    const p = featured(photos, k);
    if (p && !exclude.includes(p.image_url)) return { src: p.image_url, alt: p.alt_text || p.title, illustrative: false };
  }
  return { src: fallback.src, alt: fallback.alt, illustrative: fallback.illustrative ?? true };
}

// Slot or named photo first, then any unused published photo, else the labelled fallback.
export function realOrAny(photos, keys, fallback, exclude = []) {
  const hit = realOr(photos, keys, { ...fallback, illustrative: true }, exclude);
  return hit.illustrative ? anyOr(photos, fallback, exclude) : hit;
}

// Any published photo not already used, else the fallback.
export function anyOr(photos, fallback, exclude = []) {
  const p = photos.find((x) => x.image_url && !exclude.includes(x.image_url));
  return p ? { src: p.image_url, alt: p.alt_text || p.title, illustrative: false } : { src: fallback.src, alt: fallback.alt, illustrative: fallback.illustrative ?? true };
}
