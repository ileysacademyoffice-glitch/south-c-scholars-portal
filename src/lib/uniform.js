// Official ILEYS Academy uniform catalogue. Two designs: Category A (Playgroup to Grade 6)
// and Category B (Grade 7 and above). Every class in a category shares the same garments;
// only the age and size labels change, except that Playgroup and PP1 girls get a smaller cut
// of the same dress (see `swap` on those grades). Garment images are illustrative product
// renders (clothing only, no people) made to the school's specification; Category A's formal
// uniform follows photos of the real uniform. Category B is the corrected reference: boys in the
// long-sleeved white school shirt and school trousers, girls in a one-piece midnight-blue school
// dress built like the younger girls' dress (white collar, front zip in the dress colour to the
// navel, white hem) worn over white trousers with the long white hijab, and both in a navy fleece hoodie
// for cold weather. The hoodie carries the full-colour school crest, never a white-only version.
// The maroon sweater and maroon fleece belong to Category A only. The crest on the
// sweater, fleece, hoodie and shirt pocket and the white logo on the tracksuit jacket's chest and
// back are the genuine school logo, composited in. Every girls' school dress has long white shirt
// sleeves with buttoned cuffs, a plain front and a concealed back zip. The Category B dress is navy
// in the body and skirt, with a white collar, a white hem and the same white shirt sleeves.
// Every girls' hijab is a shaped, ready-to-wear school hijab, never a rectangular scarf wrapped
// around the body. It is long and generously sized: it covers the head, neck and shoulders, drapes
// loosely over the uniform or the fleece hoodie, and falls down the back to about the lower back,
// sometimes lower. It is never a short headscarf that stops at the shoulders.
const M = "https://media.base44.com/images/public/6b1f9ca238d4f4f060edd905/";
const gen = (id) => `${M}${id}_generated_image.png`;

export const GARMENTS = {
  shirt: { name: "White school shirt", note: "Long sleeves, school logo on the left chest pocket", src: `${M}e5816c95a05654239d9e67ba6d50b621_ileys-school-shirt.png` },
  tie: { name: "School tie", note: "Midnight blue, diagonal white stripes", src: gen("fa8b15d5fcb1ba3c9cd363d1c3151411") },
  sweater: { name: "School sweater", note: "Maroon V-neck, white-striped trim, school crest", src: `${M}1194ab8e402dc9dc77129c154c658fb4_ileys-school-sweater.png` },
  fleece: { name: "Fleece jacket", note: "Maroon hoodie, full zip, crest on the left chest", src: `${M}2300ffb6528846c43a14cc9502667173_ileys-fleece-jacket.png` },
  trousers: { name: "School trousers", note: "Midnight blue", src: gen("387a7accdddf3c70f5d26bdb678a1055") },
  schoolShoes: { name: "School shoes", note: "Plain black", src: gen("7cbfe6218fe8b1abde4a3f23817c513f") },
  dress: { name: "School dress", tag: "Front", note: "Tartan, maroon waistband, white shirt sleeves", src: gen("4a8854b668ea3eaf3f7e2de751fca63e") },
  dressBack: { name: "School dress", tag: "Back", note: "Concealed zip, lower back to neckline", src: gen("07d3da8b4edeb63eb622394166682c69") },
  dressEarly: { name: "School dress", tag: "Front", note: "Same design, cut for the youngest girls", src: gen("e82558ee63341d0c7295727e0fc49d71") },
  dressEarlyBack: { name: "School dress", tag: "Back", note: "Concealed zip, lower back to neckline", src: gen("b8b0b9011fae20bb47765e35f2dc5550") },
  hijab: { name: "School hijab", note: "Shaped pull-on hijab, long and loose, white; covers the head, neck and shoulders and drapes to the lower back", src: gen("87f02dd7495bde8377a04523da32eece") },
  hijabDrape: { name: "School hijab", tag: "Length", note: "Over the dress or the hoodie, the long drape falls down the back to about the lower back", src: gen("0119e13ec3a99c80b2171e61166b2f83") },
  whiteTrousers: { name: "Trousers", note: "White, worn under the dress", src: gen("86c94015e87b5d257534adac5d75c8ad") },
  whiteSocks: { name: "Socks", note: "White", src: gen("523036ec28cf0cdeac64a439758d132a") },
  midnightSocks: { name: "Socks", note: "Midnight blue", src: gen("6c2b87adc01f5fdd7ba4cdedb4540443") },
  sportsShoes: { name: "Sports shoes", note: "Black", src: gen("e2d2e9fc266b54eb02d0a9dbd84b433a") },
  jacketFront: { name: "Tracksuit jacket", tag: "Front", note: "Full zip, white school logo on the left chest", src: `${M}7c7b3eadd490994159b35243d58e600c_ileys-tracksuit-jacket-front.png` },
  jacketBack: { name: "Tracksuit jacket", tag: "Back", note: "School branding in white", src: `${M}5d33c27f625fd1732107e1b9162ee261_ileys-tracksuit-jacket-back.png` },
  trackTrousers: { name: "Tracksuit trousers", note: "Two white side stripes", src: gen("942d5a759e8d9928611e77631564737b") },
  tshirt: { name: "Sports T-shirt", tag: "Hot weather", note: "Breathable, worn instead of the jacket", src: gen("2e61e6f1ace6aa52cfebc02804efe8cb") },
  sportsSkirt: { name: "Sports skirt", note: "White piping on the hem and side slits", src: gen("fa9873cf90afcb72df993cee39700fe6") },
  hoodie: { name: "Navy fleece hoodie", note: "Cold weather only, over the uniform, full-colour school crest", src: gen("1aaee6e30c76077b949920320b6d1b75") },
  olderDress: { name: "School dress", note: "One-piece, white shirt sleeves, white collar and hem", src: gen("79c394089982afa51497876b2e779879") },
};

export const SWATCHES = {
  midnight: { name: "Midnight blue", role: "Main colour", className: "bg-swatch-midnight" },
  maroon: { name: "Maroon", role: "Sweater and fleece, Playgroup to Grade 6", className: "bg-swatch-maroon" },
  white: { name: "White", role: "Supporting colour", className: "bg-swatch-white" },
  black: { name: "Black", role: "Supporting colour", className: "bg-swatch-black" },
  tartan: { name: "School tartan", role: "Girls' dress, Playgroup to Grade 6", image: `${M}b4ff8749c69a65921f232c63ef7c886c_ileys-tartan-swatch.png` },
};

export const CATEGORIES = {
  A: {
    label: "Category A",
    name: "Playgroup to Grade 6",
    summary: "Formal and sports uniforms for boys and girls.",
    boys: [
      {
        title: "Formal uniform",
        note: "The maroon school sweater is worn over the white shirt and tie. The maroon hooded fleece jacket is worn over the shirt or the sweater.",
        items: ["shirt", "tie", "sweater", "fleece", "trousers", "midnightSocks", "schoolShoes"],
      },
      {
        title: "Sports uniform",
        note: "In hot weather, the sports T-shirt is worn instead of the jacket, with the same trousers, socks and shoes.",
        items: ["jacketFront", "jacketBack", "tshirt", "trackTrousers", "midnightSocks", "sportsShoes"],
      },
    ],
    girls: [
      {
        title: "Formal uniform",
        note: "One complete dress: a school tartan bodice and pleated tartan skirt joined by a maroon waistband, with a white collar, long white shirt sleeves with buttoned cuffs, a plain front and a concealed back zip. It is worn over white trousers, with the long white school hijab over the dress, its drape falling down the back to about the lower back. Over the dress, girls can wear the maroon school sweater or the maroon fleece jacket, the same one the boys wear.",
        items: ["dress", "dressBack", "sweater", "fleece", "hijab", "hijabDrape", "whiteTrousers", "whiteSocks", "schoolShoes"],
      },
      {
        title: "Sports uniform",
        note: "The same tracksuit as the boys, with the school logo in white on the chest and back of the jacket. The sports skirt is worn over the striped trousers, with the long white school hijab. In hot weather, the sports T-shirt is worn instead of the jacket.",
        items: ["hijab", "jacketFront", "jacketBack", "tshirt", "sportsSkirt", "trackTrousers", "whiteSocks", "sportsShoes"],
      },
    ],
    swatches: [
      { key: "maroon", uses: "Sweater, fleece jacket, dress waistband" },
      { key: "midnight", uses: "Tie, trousers, tracksuit, sports skirt, boys' socks" },
      { key: "white", uses: "Shirt, dress collar and sleeves, long hijab, girls' trousers and socks, sweater trim, stripes, skirt piping, tracksuit logo" },
      { key: "tartan", uses: "Girls' dress bodice and skirt" },
      { key: "black", uses: "School and sports shoes" },
    ],
  },
  B: {
    label: "Category B",
    name: "Grade 7 and above",
    summary: "White shirt and school trousers, the one-piece school dress, and a navy fleece hoodie for cold weather.",
    boys: [
      {
        title: "School uniform",
        note: "The long-sleeved white school shirt, worn with the school trousers.",
        items: ["shirt", "trousers", "midnightSocks", "schoolShoes"],
      },
      {
        title: "Cold weather",
        note: "The navy fleece hoodie is a separate outer garment, worn over the white shirt when the weather is cold.",
        items: ["hoodie"],
      },
    ],
    looks: [
      { title: "Everyday: shirt and trousers", items: ["shirt", "trousers", "midnightSocks", "schoolShoes"] },
      { title: "Cold weather: with the navy fleece hoodie", items: ["hoodie", "trousers", "midnightSocks", "schoolShoes"] },
    ],
    girls: [
      {
        title: "School uniform",
        note: "One complete one-piece dress, cut like the younger girls' dress: full length, a plain midnight blue body and pleated skirt, a white collar, a front zip in the dress colour down to about navel height, a white hem at the bottom, and the same long white shirt sleeves with white buttoned cuffs. It is worn over white trousers, with the long white school hijab, which drapes loosely over the dress down the back to about the lower back, and white socks. In cold weather the navy fleece hoodie is worn over the dress, with the hijab kept on over it.",
        items: ["olderDress", "hoodie", "hijab", "hijabDrape", "whiteTrousers", "whiteSocks", "schoolShoes"],
      },
    ],
    swatches: [
      { key: "midnight", uses: "Fleece hoodie, trousers, dress, boys' socks" },
      { key: "white", uses: "Shirt, long hijab, dress collar, sleeves and hem, girls' trousers and socks" },
      { key: "black", uses: "School shoes" },
    ],
  },
};

// Approximate ages are a guide, not a requirement.
export const GRADES = [
  { id: "playgroup", label: "Playgroup", age: "3–4", category: "A", swap: { dress: "dressEarly", dressBack: "dressEarlyBack" } },
  { id: "pp1", label: "PP1", age: "4–5", category: "A", swap: { dress: "dressEarly", dressBack: "dressEarlyBack" } },
  { id: "pp2", label: "PP2", age: "5–6", category: "A" },
  { id: "grade-1", label: "Grade 1", age: "6–7", category: "A" },
  { id: "grade-2", label: "Grade 2", age: "7–8", category: "A" },
  { id: "grade-3", label: "Grade 3", age: "8–9", category: "A" },
  { id: "grade-4", label: "Grade 4", age: "9–10", category: "A" },
  { id: "grade-5", label: "Grade 5", age: "10–11", category: "A" },
  { id: "grade-6", label: "Grade 6", age: "11–12", category: "A" },
  { id: "grade-7", label: "Grade 7", age: "12–13", category: "B" },
  { id: "grade-8", label: "Grade 8 and above", age: "13–14", category: "B" },
];