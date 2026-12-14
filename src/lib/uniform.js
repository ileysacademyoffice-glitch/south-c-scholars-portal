// Official ILEYS Academy uniform catalogue. Two designs: Category A (Playgroup to Grade 6)
// and Category B (Grade 7 and above). Every class in a category shares the same garments;
// only the age and size labels change, except that Playgroup and PP1 girls get a smaller cut
// of the same dress (see `swap` on those grades). Garment images are illustrative product
// renders (clothing only, no people) made to the school's specification; the crest on the
// vest, coat and girls' dress and the jacket-back branding are the genuine school logo,
// composited in. Every girls' school dress has long white shirt sleeves with buttoned cuffs,
// and every girls' dress has a plain front and a concealed back zip.
const M = "https://media.base44.com/images/public/6b1f9ca238d4f4f060edd905/";
const gen = (id) => `${M}${id}_generated_image.png`;

export const GARMENTS = {
  shirt: { name: "White school shirt", note: "Long sleeves", src: gen("d166cd8af6a7e82173587bce329485c9") },
  tie: { name: "School tie", note: "Midnight blue, fine white stripes", src: gen("fa8b15d5fcb1ba3c9cd363d1c3151411") },
  trousers: { name: "School trousers", note: "Midnight blue", src: gen("387a7accdddf3c70f5d26bdb678a1055") },
  schoolShoes: { name: "School shoes", note: "Plain black", src: gen("7cbfe6218fe8b1abde4a3f23817c513f") },
  dress: { name: "School dress", tag: "Front", note: "White shirt sleeves with buttoned cuffs, school tartan", src: `${M}796d72d1ea11cbc285e184624f987ad7_ileys-girls-dress-front.png` },
  dressBack: { name: "School dress", tag: "Back", note: "Concealed zip, lower back to neckline", src: `${M}03f9a4a4ed5955dd89e096b665c18033_ileys-girls-dress-back.png` },
  dressEarly: { name: "School dress", tag: "Front", note: "Same design, cut for the youngest girls", src: `${M}1c5b6b6c2e485b124b77ba04d6886e1f_ileys-girls-dress-front-early.png` },
  dressEarlyBack: { name: "School dress", tag: "Back", note: "Concealed zip, lower back to neckline", src: `${M}29a840788b7f4d5638314134bd08a77e_ileys-girls-dress-back-early.png` },
  collarDress: { name: "School dress", tag: "Front", note: "White collar, white shirt sleeves with buttoned cuffs", src: `${M}45bf4cc5d4c5fba14b8e1a122f4bbbea_ileys-girls-dress-b-front.png` },
  collarDressBack: { name: "School dress", tag: "Back", note: "Concealed zip, lower back to neckline", src: gen("45546c53ebee64d7fb470c382a87752d") },
  hijab: { name: "School veil", note: "White, covers the hair, shoulders and chest", src: gen("afe41b4d6810a9afa967f6334b763130") },
  whiteTrousers: { name: "Trousers", note: "White, worn under the dress", src: gen("86c94015e87b5d257534adac5d75c8ad") },
  whiteSocks: { name: "Socks", note: "White", src: gen("523036ec28cf0cdeac64a439758d132a") },
  midnightSocks: { name: "Socks", note: "Midnight blue", src: gen("6c2b87adc01f5fdd7ba4cdedb4540443") },
  sportsShoes: { name: "Sports shoes", note: "Black", src: gen("e2d2e9fc266b54eb02d0a9dbd84b433a") },
  jacketFront: { name: "Tracksuit jacket", tag: "Front", note: "Full zip, band collar", src: gen("31570491d777543330a6871b48206e3d") },
  jacketBack: { name: "Tracksuit jacket", tag: "Back", note: "School branding in white", src: `${M}5d33c27f625fd1732107e1b9162ee261_ileys-tracksuit-jacket-back.png` },
  trackTrousers: { name: "Tracksuit trousers", note: "Two white side stripes", src: gen("942d5a759e8d9928611e77631564737b") },
  tshirt: { name: "Sports T-shirt", tag: "Hot weather", note: "Breathable, worn instead of the jacket", src: gen("2e61e6f1ace6aa52cfebc02804efe8cb") },
  sportsDress: { name: "Sports dress", tag: "Front", note: "Two white stripes, plain front", src: gen("8f0ab9710afa711e98f3afebc82f9952") },
  sportsDressBack: { name: "Sports dress", tag: "Back", note: "Concealed zip, lower back to collar", src: gen("729719124481fff8a61b098b4087daaf") },
  vest: { name: "School vest", note: "With the school crest", src: `${M}42bcdf21192807c1670c31e2c8679352_ileys-school-vest.png` },
  coat: { name: "Hooded school coat", note: "Heavy and warm, with the crest", src: `${M}b3b29a51ae2a363e86408a96a36b9ba8_ileys-hooded-coat.png` },
};

export const SWATCHES = {
  midnight: { name: "Midnight blue", role: "Main colour", className: "bg-swatch-midnight" },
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
      { title: "Formal uniform", items: ["shirt", "tie", "trousers", "schoolShoes"] },
      {
        title: "Sports uniform",
        note: "In hot weather, the sports T-shirt is worn instead of the jacket, with the same trousers, socks and shoes.",
        items: ["jacketFront", "jacketBack", "tshirt", "trackTrousers", "midnightSocks", "sportsShoes"],
      },
    ],
    girls: [
      {
        title: "Formal uniform",
        note: "One complete dress, not a shirt and skirt: a white bodice and collar with long white shirt sleeves and buttoned cuffs, joined to the school tartan, with the crest on the left chest, a plain front and a concealed back zip. It is worn over white trousers, with the white school veil over the dress.",
        items: ["dress", "dressBack", "hijab", "whiteTrousers", "whiteSocks", "schoolShoes"],
      },
      {
        title: "Sports uniform",
        note: "No separate skirt. The sports dress flares like a skirt, closes with a concealed back zip and is worn over the striped trousers, with the white school veil.",
        items: ["hijab", "sportsDress", "sportsDressBack", "trackTrousers", "whiteSocks", "sportsShoes"],
      },
    ],
    swatches: [
      { key: "midnight", uses: "Tie, trousers, tracksuit, sports dress, boys' socks" },
      { key: "white", uses: "Shirt, dress bodice, collar and sleeves, veil, girls' trousers and socks, stripes" },
      { key: "tartan", uses: "Girls' school dress" },
      { key: "black", uses: "School and sports shoes" },
    ],
  },
  B: {
    label: "Category B",
    name: "Grade 7 and above",
    summary: "One shared design for Grade 7, Grade 8 and above.",
    boys: [{ title: "School uniform", items: ["vest", "coat", "trousers", "midnightSocks", "schoolShoes"] }],
    looks: [
      { title: "With the school vest", items: ["vest", "trousers", "midnightSocks", "schoolShoes"] },
      { title: "With the hooded coat", items: ["coat", "trousers", "midnightSocks", "schoolShoes"] },
    ],
    girls: [
      {
        title: "School uniform",
        note: "No skirt. The midnight-blue dress has a white collar, long white shirt sleeves with buttoned cuffs, a plain front and a concealed back zip. It is worn over white trousers, with the white school veil over the dress.",
        items: ["collarDress", "collarDressBack", "hijab", "whiteTrousers", "whiteSocks", "schoolShoes"],
      },
    ],
    swatches: [
      { key: "midnight", uses: "Vest, hooded coat, trousers, dress, boys' socks" },
      { key: "white", uses: "Veil, dress collar and sleeves, girls' trousers and socks" },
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