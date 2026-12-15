// Video studio configuration shared by the page and the backend.
// New clips are rendered by the platform's built-in video generation, billed in
// integration credits. The sample clips are illustrative renders made for this page.
export const CLIP_SECONDS = 6;
export const CLIP_CREDITS = 30;
const V = "https://media.base44.com/videos/public/6b1f9ca238d4f4f060edd905/";
const M = "https://media.base44.com/images/public/6b1f9ca238d4f4f060edd905/";

export const STYLES = [
  {
    id: "cinematic",
    label: "Cinematic",
    note: "Filmic contrast, shallow depth of field, slow deliberate camera moves",
    prompt: "cinematic film look, shallow depth of field, filmic contrast, warm highlights, slow deliberate camera move",
  },
  {
    id: "daylight",
    label: "Natural Daylight",
    note: "Soft daylight, true colours, gentle shadows, light handheld feel",
    prompt: "natural daylight, soft even lighting, true-to-life colours, gentle shadows, light handheld documentary feel",
  },
  {
    id: "studio",
    label: "Studio Commercial",
    note: "Clean studio lighting, polished advert finish",
    prompt: "clean studio commercial lighting, polished advertising finish, crisp highlights, product-catalogue look",
  },
  {
    id: "golden",
    label: "Golden Hour",
    note: "Low warm sun, long shadows, glowing sky",
    prompt: "golden hour light, low warm sun, long soft shadows, glowing sky, gentle lens flare",
  },
  {
    id: "evening",
    label: "Evening Low Light",
    note: "Cool ambient tones, soft pools of warm light, calm mood",
    prompt: "evening low light, cool ambient tones, soft pools of warm light, calm quiet mood",
  },
];

export const ASPECTS = [
  { id: "16:9", label: "Landscape", note: "Website, YouTube" },
  { id: "9:16", label: "Vertical", note: "Reels, TikTok, status" },
];

export const SAMPLES = [
  {
    id: "classroom",
    title: "Classroom, late afternoon",
    style: "Cinematic",
    aspect: "16:9",
    src: V + "c6007cfd9d6218a7e4d544678659703a_Classroom_clip.mp4",
    poster: M + "a1022446cdc45abc672a70e1f488d2d0_generated_image.png",
  },
  {
    id: "sports",
    title: "Sports session on the field",
    style: "Natural Daylight",
    aspect: "16:9",
    src: V + "ec6e08cf56db68f4d26f5657ed3bdf4a_Sports_clip.mp4",
    poster: M + "c8c1fe32809326d4fe3f8cf31a98e3d6_ileys-football-midnight-tracksuit.png",
  },
  {
    id: "library",
    title: "Reading in the library",
    style: "Cinematic",
    aspect: "9:16",
    src: V + "ace66aabafec65e0513868b03bf30fa4_Library_vertical_clip.mp4",
    poster: M + "b65a7c682570d30ca83d054422b35f51_generated_image.png",
  },
];

export const STYLE_IDS = STYLES.map((s) => s.id);

export const styleById = (id) => STYLES.find((s) => s.id === id) ?? STYLES[0];

export const sampleFor = (aspect) => SAMPLES.find((s) => s.aspect === aspect) ?? SAMPLES[0];

export const PROMPT_MIN = 8;