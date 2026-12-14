// Official ILEYS Academy uniform catalogue. Two designs: Category A (Playgroup to Grade 6)
// and Category B (Grade 7 and above). Every class in a category shares the same garments;
// only the age and size labels change. Garment images are illustrative product renders
// (clothing only, no people) made to the school's specification; the crest on the vest and
// coat and the jacket-back branding are the genuine school logo, composited in.
const M = "https://media.base44.com/images/public/6b1f9ca238d4f4f060edd905/";
const gen = (id) => `${M}${id}_generated_image.png`;

export const GARMENTS = {
  shirt: { name: "White school shirt", note: "Long sleeves", src: gen("d166cd8af6a7e82173587bce329485c9") },
  tie: { name: "School tie", note: "Midnight blue, fine white stripes", src: gen("fa8b15d5fcb1ba3c9cd363d1c3151411") },
  trousers: { name: "School trousers", note: "Midnight blue", src: gen("387a7accdddf3c70f5d26bdb678a1055") },
  schoolShoes: { name: "School shoes", note: "Plain black", src: gen("7cbfe6218fe8b1abde4a3f23817c513f") },
  dress: { name: "School dress", note: "Long sleeves, matching front zip", src: `${M}86a003213637e7fb662a91e41f4b034e_ileys-girls-dress-playgroup-grade6.png` },
  collarDress: { name: "School dress", note: "White collar, matching front zip", src: gen("40d42df8471e8b67d6c4c0f5432ca4c7") },
  hijab: { name: "School hijab", note: "White", src: gen("afe41b4d6810a9afa967f6334b763130") },
  whiteTrousers: { name: "Trousers", note: "White, worn under the dress", src: gen("86c94015e87b5d257534adac5d75c8ad") },
  whiteSocks: { name: "Socks", note: "White", src: gen("523036ec28cf0cdeac64a439758d132a") },
  midnightSocks: { name: "Socks", note: "Midnight blue", src: gen("6c2b87adc01f5fdd7ba4cdedb4540443") },
  sportsShoes: { name: "Sports shoes", note: "Black", src: gen("e2d2e9fc266b54eb02d0a9dbd84b433a") },
  jacketFront: { name: "Tracksuit jacket", tag: "Front", note: "Full zip, band collar", src: gen("31570491d777543330a6871b48206e3d") },
  jacketBack: { name: "Tracksuit jacket", tag: "Back", note: "School branding in white", src: `${M}5d33c27f625fd1732107e1b9162ee261_ileys-tracksuit-jacket-back.png` },
  trackTrousers: { name: "Tracksuit trousers", note: "Two white side stripes", src: gen("942d5a759e8d9928611e77631564737b") },
  tshirt: { name: "Sports T-shirt", tag: "Hot weather", note: "Breathable, worn instead of the jacket", src: gen("2e61e6f1ace6aa52cfebc02804efe8cb") },
  sportsDress: { name: "Sports dress", note: "Two white stripes on sleeves and sides", src: gen("515f619de4c472402d39f759443c3ffd") },
  vest: { name: "School vest", note: "With the school crest", src: `${M}42bcdf21192807c1670c31e2c8679352_ileys-school-vest.png` },
  coat: { name: "Hooded school coat", note: "Heavy and warm, with the crest", src: `${M}b3b29a51ae2a363e86408a96a36b9ba8_ileys-hooded-coat.png` },
};

export const SWATCHES = {
  midnight: { name: "Midnight blue", role: "Main colour", className: "bg-swatch-midnight" },
  white: { name: "White", role: "Supporting colour", className: "bg-swatch-white" },
  black: { name: "Black", role: "Supporting colour", className: "bg-swatch-black" },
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
        note: "No skirt. The dress is worn over white trousers, with the white hijab over the dress.",
        items: ["dress", "hijab", "whiteTrousers", "whiteSocks", "schoolShoes"],
      },
      {
        title: "Sports uniform",
        note: "No separate skirt. The sports dress flares like a skirt and is worn over the striped trousers, with the white hijab.",
        items: ["hijab", "sportsDress", "trackTrousers", "whiteSocks", "sportsShoes"],
      },
    ],
    swatches: [
      { key: "midnight", uses: "Tie, trousers, dresses, tracksuit, boys' socks" },
      { key: "white", uses: "Shirt, hijab, girls' trousers and socks, stripes" },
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
        note: "No skirt. The dress with its white collar is worn over white trousers, with the white hijab over the dress.",
        items: ["collarDress", "hijab", "whiteTrousers", "whiteSocks", "schoolShoes"],
      },
    ],
    swatches: [
      { key: "midnight", uses: "Vest, hooded coat, trousers, dress, boys' socks" },
      { key: "white", uses: "Hijab, dress collar, girls' trousers and socks" },
      { key: "black", uses: "School shoes" },
    ],
  },
};

// Approximate ages are a guide, not a requirement.
export const GRADES = [
  { id: "playgroup", label: "Playgroup", age: "3–4", category: "A" },
  { id: "pp1", label: "PP1", age: "4–5", category: "A" },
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