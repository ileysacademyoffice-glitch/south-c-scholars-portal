// Where site media lives. Files originally uploaded to Base44 are mirrored in the Supabase
// "media" bucket under site/ (run scripts/migrate-media.mjs once), then set
// VITE_MEDIA_SOURCE=supabase in .env to switch every URL over. Until then the old URLs keep working.
const BASE44_MEDIA = /^https:\/\/(?:media\.base44\.com|base44\.app)\/.+\/([^/?#]+)$/;
const env = (typeof import.meta !== "undefined" && import.meta.env) || {};
const SUPABASE_URL = env.VITE_SUPABASE_URL;
const ON = env.VITE_MEDIA_SOURCE === "supabase" && Boolean(SUPABASE_URL);

export const isBase44Media = (url) => typeof url === "string" && BASE44_MEDIA.test(url);
export const mediaFileName = (url) => url.match(BASE44_MEDIA)?.[1];

export function resolveMedia(url) {
  if (!ON || typeof url !== "string") return url;
  const name = mediaFileName(url);
  return name ? `${SUPABASE_URL}/storage/v1/object/public/media/site/${name}` : url;
}
