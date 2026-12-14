// AI-generated illustrative photography for subjects the school has not photographed
// yet. Always rendered through <Photo illustrative>, which labels it "Illustrative
// image"; never captioned as ILEYS Academy's campus, learners or staff.
const M = "https://media.base44.com/images/public/6b1f9ca238d4f4f060edd905/";
export const ILLUSTRATIVE = {
  library: M + "cfb6d4a059136175d2402a37730b8b9a_generated_image.png",
  lab: M + "d72432faedf208ad133b6e23add9c8a5_generated_image.png",
  classroom: M + "33b92cdff8b97b9a799a5caf5b33e445_generated_image.png",
  quran: M + "4eeedc67792891a1f1bd9a8784d751bc_generated_image.png",
  madrasa: M + "5abb1b776c119ce2bd0765ed05e6fb00_generated_image.png",
  ict: M + "c67e3e930f542aea3369f1c6df1c4b8a_generated_image.png",
  swim: M + "367a78660f36ea6033239305c4abb423_generated_image.png",
  skate: M + "3ed4b9f5b33a9ab0c8be386c8ce46612_generated_image.png",
  football: M + "950fd3e1090f5593add68077ba132566_generated_image.png",
  arrival: M + "c3fb484a69ee2d3a17bef672a01ac7aa_generated_image.png",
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

const matches = (photo, key) => Boolean(photo.image_url?.endsWith(FEATURED[key]));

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