import { ASSETS, SCHOOL } from "@/lib/school";

const F = "https://base44.app/api/apps/6b1f9ca238d4f4f060edd905/files/mp/public/6b1f9ca238d4f4f060edd905/";
const M = "https://media.base44.com/images/public/6b1f9ca238d4f4f060edd905/";

export const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Archivo:wdth,wght@62..125,500..900&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=DM+Sans:opsz,wght@9..40,400..700&family=Instrument+Serif:ital@0;1&family=Outfit:wght@400..700&family=Source+Sans+3:wght@400..700&display=swap";

// AI-generated illustrative photography. Always labelled "Illustrative image",
// never captioned as ILEYS Academy's campus, learners or staff.
export const AI = {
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

// The school's own photographs.
export const REAL = {
  campus: ASSETS.campus,
  quranClass: ASSETS.quranClass,
  trip: ASSETS.assemblyTrip,
  gradRed: F + "732547f9252f52a79450a40d91304417_graduation-2026-0045.jpg",
  gradKG: F + "d2b1aadda23ad5aafc61622a4f076bde_graduation-2026-0053.jpg",
  election: F + "a5473f96ac86304eacbe7c739ac58b70_2026-4.jpeg",
};

export const NAV_ANCHORS = [
  ["Academics", "#academics"],
  ["Islamic Education", "#islamic"],
  ["Student Life", "#student-life"],
  ["Admissions", "#admissions"],
  ["Fees", "#fees"],
  ["Contact", "#contact"],
];

export const FACTS = ["CBC + Islamic education", "Play Group to Grade 8", "Admission open all year", `Established ${SCHOOL.established}`];
export const ISLAMIC = ["Qur'an & Hifdh", "Tajweed", "Arabic Language", "Tawheed", "Fiqh", "Hadith", "Seerah", "Tarbiyah"];
export const STEPS = [
  ["Enquire", "Send an enquiry online, call, or message us on WhatsApp."],
  ["Visit the school", "Book a visit to see the classrooms and meet the team."],
  ["Discuss placement", "We confirm the right class and available vacancies."],
  ["Enrol", "The office guides you through registration and the admission fee."],
];
export const REQUIREMENTS = ["Birth certificate or birth notification", "Previous school report, where applicable", "Transfer or leaving certificate, where applicable"];
export const ADMISSION_FEES = [["Play Group", "FREE"], ["PP1", "FREE"], ["PP2", "FREE"], ["Grade 1 and above", "KSh 500"]];
export const TERM_FEES = [["Play Group", "KSh 30,000"], ["PP1 – PP2", "KSh 35,000"], ["Grades 1 – 3", "KSh 40,000"], ["Grades 4 – 6", "KSh 45,000"], ["Grades 7 – 8", "KSh 55,000"]];
export const MEALS = [["Daily", "KSh 100"], ["Monthly estimate", "KSh 2,000"], ["Termly estimate", "KSh 6,000"]];
export const PARENT_LINKS = [
  { title: "School fees", text: "The 2026 fee structure, meals and transport.", href: "#fees" },
  { title: "Term dates", text: "Opening and closing dates, confirmed by the office.", href: "#contact" },
  { title: "Forms & documents", text: "What to bring when you apply.", href: "#admissions" },
];

const COPY = {
  academics: {
    eyebrow: "Academics",
    title: "Two curricula, one well-rounded learner",
    text: "The full Kenyan Competency-Based Curriculum, taught through practical, learner-centred lessons from Play Group to Grade 8.",
  },
  islamic: {
    eyebrow: "Islamic Education",
    title: "Qur'an, Arabic and character, every day",
    text: "Qur'an and Hifdh, Tajweed, Arabic, Fiqh, Seerah and Tarbiyah, taught as a dedicated programme at every level.",
  },
  "student-life": {
    eyebrow: "Student Life",
    title: "Learning, growing and leading together",
    text: "Sport, off-campus swimming and skating, educational trips and elected student leadership.",
  },
};
const banner = (id, img, alt, tone) => ({ id, img, alt, tone, ai: true, ...COPY[id] });
const LAB = "Illustration of pupils using a microscope in a science lab";
const MADRASA = "Illustration of children reading at wooden stands in a madrasa";
const FOOTBALL = "Illustration of pupils playing football";

// Inner-page openings per concept, chosen so no photo repeats within a concept.
export const INNER = {
  a: [banner("academics", AI.lab, LAB, "navy"), banner("islamic", AI.madrasa, MADRASA, "gold"), banner("student-life", AI.skate, "Illustration of a girl roller skating", "red")],
  b: [banner("academics", AI.ict, "Illustration of pupils learning in an ICT lab", "navy"), banner("islamic", AI.quran, "Illustration of a Qur'an resting on a carved wooden stand", "gold"), banner("student-life", AI.football, FOOTBALL, "red")],
  c: [banner("academics", AI.lab, LAB, "navy"), banner("islamic", AI.madrasa, MADRASA, "gold"), banner("student-life", AI.football, FOOTBALL, "red")],
};

export const CONCEPTS = {
  a: {
    id: "a",
    letter: "A",
    cls: "concept-a",
    name: "Navy & Gold",
    title: "The premium academic identity",
    idea: "A ceremonial, editorial school: a centred crest, classic serif typography, arch-framed photography and fine gold detailing on deep navy and warm ivory. Red appears only in small, deliberate touches.",
    bestFor: "Prestige and trust",
    headClass: "font-c-head font-semibold",
    sample: "Knowledge. Faith. Discipline.",
    accent: "A brighter tomorrow.",
    accentClass: "font-c-accent font-medium italic text-c-navy",
    fonts: [["Headings", "Cormorant Garamond, semibold and italic"], ["Body", "Source Sans 3, regular and semibold"]],
    palette: [
      { name: "Deep navy", hex: "#0F1E3F", role: "Lead colour: masthead, hero, footer", cls: "bg-c-navy", share: 40 },
      { name: "Warm ivory", hex: "#FAF6EE", role: "Page background", cls: "bg-c-paper", share: 35 },
      { name: "White", hex: "#FFFFFF", role: "Cards and reading areas", cls: "bg-c-surface", share: 10 },
      { name: "Academy gold", hex: "#C4A15A", role: "Rules, numerals and fine details", cls: "bg-c-gold", share: 12 },
      { name: "Crest red", hex: "#A61E2D", role: "Tiny accents only", cls: "bg-c-red", share: 3 },
    ],
    hero: AI.library,
    heroAlt: "Illustration of pupils reading in a sunlit library",
    heroNote: "A sunlit library in warm, editorial light, shown full width beneath a navy veil.",
    strengths: [
      "Reads instantly as an established private school, which matters for a school founded in 2024.",
      "Navy and gold echo the crest's banner and laurel, so the logo sits naturally on every page.",
      "Arch frames and calm layouts give Islamic education a dignified, reverent setting.",
    ],
    tradeoff: "The most formal of the three. It relies on strong photography to stay warm for parents of very young children.",
  },
  b: {
    id: "b",
    letter: "B",
    cls: "concept-b",
    name: "Navy & Red",
    title: "The bold educational identity",
    idea: "A confident, contemporary school: bold condensed headlines, split-screen photography with diagonal cuts, solid navy and red blocks, and gold kept for rare highlights.",
    bestFor: "Impact and enquiries",
    headClass: "font-c-head font-extrabold uppercase c-condensed",
    sample: "Knowledge. Faith. Discipline.",
    accent: "A brighter tomorrow.",
    accentClass: "inline-block bg-c-red px-2 py-0.5 font-c-head font-extrabold uppercase text-c-paper c-condensed",
    fonts: [["Headings", "Archivo condensed, extra bold capitals"], ["Body", "Inter, regular and semibold"]],
    palette: [
      { name: "Deep navy", hex: "#0C1E4A", role: "Structure: hero, blocks, footer", cls: "bg-c-navy", share: 35 },
      { name: "School red", hex: "#B91C2E", role: "Buttons, labels and energy", cls: "bg-c-red", share: 15 },
      { name: "White", hex: "#FFFFFF", role: "Page background", cls: "bg-c-paper", share: 35 },
      { name: "Soft grey", hex: "#F1F3F7", role: "Alternate sections", cls: "bg-c-surface", share: 13 },
      { name: "Gold", hex: "#D4A63F", role: "Rare highlights", cls: "bg-c-gold", share: 2 },
    ],
    hero: AI.lab,
    heroAlt: "Illustration of pupils using a microscope in a science lab",
    heroNote: "A close, energetic science lab scene, set in a split screen with a diagonal cut.",
    strengths: [
      "The most memorable and confident. Red calls to action are impossible to miss, which supports enquiries.",
      "High contrast stays readable on phones and in bright sunlight.",
      "Energetic layouts suit science, ICT, sport and leadership stories.",
    ],
    tradeoff: "Red at this scale can feel loud or urgent, and it is the least heritage in tone. It needs strict rules to stay premium.",
  },
  c: {
    id: "c",
    letter: "C",
    cls: "concept-c",
    name: "Balanced brand system",
    title: "Navy, red and gold, coordinated",
    idea: "A warm, modern institution that uses the whole crest: a navy, red and gold brand stripe, colour-coded sections (navy for Academics, gold for Islamic Education, red for Student Life), rounded photography and a friendly sans with an elegant serif accent.",
    bestFor: "Warmth and wayfinding",
    headClass: "font-c-head font-semibold tracking-tight",
    sample: "Knowledge, faith and discipline",
    accent: "for a brighter tomorrow.",
    accentClass: "font-c-accent italic text-c-red",
    fonts: [["Headings", "Outfit, semibold"], ["Accent", "Instrument Serif, italic"], ["Body", "DM Sans, regular and medium"]],
    palette: [
      { name: "Navy", hex: "#1B2A5E", role: "Academics, structure and text", cls: "bg-c-navy", share: 30 },
      { name: "Red", hex: "#B3263A", role: "Student Life and main buttons", cls: "bg-c-red", share: 12 },
      { name: "Gold", hex: "#CF9F3A", role: "Islamic Education and highlights", cls: "bg-c-gold", share: 10 },
      { name: "White", hex: "#FFFFFF", role: "Page background", cls: "bg-c-paper", share: 33 },
      { name: "Warm sand", hex: "#F6F3EE", role: "Alternate sections and cards", cls: "bg-c-surface", share: 15 },
    ],
    hero: AI.classroom,
    heroAlt: "Illustration of pupils learning together with their teacher",
    heroNote: "A bright, collaborative classroom that anchors a mosaic of navy, gold and red tiles.",
    strengths: [
      "Uses every colour in the crest, so the site feels unmistakably ILEYS.",
      "Colour-coded sections help parents find Academics, Islamic Education and Student Life quickly.",
      "Warm and approachable for families from Play Group to Grade 8.",
    ],
    tradeoff: "Three colours need the strictest discipline to stay elegant, and it is less formal than Concept A.",
  },
};

export const REVIEW = {
  keep: [
    { src: REAL.gradRed, title: "Graduation 2026", note: "Joyful, sharp, and already in the school's red and gold." },
    { src: REAL.gradKG, title: "Kindergarten graduation", note: "Warm, candid and well lit." },
    { src: REAL.trip, title: "National Assembly trip", note: "A strong group shot for leadership and learning." },
    { src: REAL.quranClass, title: "Qur'an lesson", note: "Authentic Islamic education in action." },
    { src: REAL.campus, title: "Campus entrance", note: "The best establishing shot. Use at medium size, not full screen." },
    { src: REAL.election, title: "Student elections", note: "A real leadership story. Crop a little tighter." },
  ],
  retire: [
    { src: ASSETS.corridor, title: "Outdoor assessment corridor", note: "Stained walls and an empty foreground. Used on four pages today." },
    { src: ASSETS.graduation, title: "Cut-out graduation group", note: "Pasted onto white at low resolution. The 2026 ceremony photos replace it." },
    { src: F + "eaf1a34152d1df02552e726bc997e4a1_graduation-2026-0038.jpg", title: "Cake close-up", note: "Very dark and heavily processed." },
    { src: F + "dda797cdb11f6fb341dc32872874677e_graduation-2026-0018.jpg", title: "Certificate photos (six)", note: "The same backdrop and pose six times. Keep one at most." },
    { src: F + "faa7dba065e7557c7a86a48bff699e66_2026-5.jpeg", title: "Ballot by a worn wall", note: "The building behind distracts. The other election photo is stronger." },
    { src: ASSETS.assessment, title: "Assessment classroom", note: "Dim and flat. Gallery only, never a headline image." },
  ],
  gaps: [
    { src: AI.lab, title: "Science laboratory" },
    { src: AI.ict, title: "ICT laboratory" },
    { src: AI.library, title: "Library and reading" },
    { src: AI.classroom, title: "Classroom learning" },
    { src: AI.quran, title: "Islamic education" },
    { src: AI.madrasa, title: "Qur'an study" },
    { src: AI.swim, title: "Swimming, off campus" },
    { src: AI.skate, title: "Skating, off campus" },
    { src: AI.football, title: "Football and PE" },
    { src: AI.arrival, title: "Admissions and first day" },
  ],
};