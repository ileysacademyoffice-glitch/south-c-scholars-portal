// AI-generated illustrative photography for subjects the school has not photographed
// yet. Always rendered through <Photo illustrative>, which labels it "Illustrative
// image"; never captioned as ILEYS Academy's campus, learners or staff.
// Pupils follow the official uniform guide: Somali learners only, in the uniform and at
// the age of their grade, shown at their activity rather than as portraits.
const M = "https://media.base44.com/images/public/6b1f9ca238d4f4f060edd905/";
export const ILLUSTRATIVE = {
  library: M + "b65a7c682570d30ca83d054422b35f51_generated_image.png", // Grade 5, cold-weather sweaters
  lab: M + "f669239ce4e4a37fcbb0226d6d4a78e5_generated_image.png", // Grade 5
  classroom: M + "ecdf624489c8ef16489b58d57a307bfd_generated_image.png", // Grade 3
  quran: M + "4eeedc67792891a1f1bd9a8784d751bc_generated_image.png",
  madrasa: M + "c1eab45f233430d599c94537a64e7bc8_generated_image.png", // Grade 4
  ict: M + "2ab7949a20e22a5deb5b35f4a2c23611_generated_image.png", // Grade 5
  swim: M + "4f642d8cedfc555640b2f47cae07da08_generated_image.png",
  skate: M + "7a3ea1d39e0298fcd9f97cddf7fa60c6_generated_image.png", // Thursday sportswear
  football: M + "30908d9718861ce3b8b9c21a9a1b2630_generated_image.png", // Thursday sportswear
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