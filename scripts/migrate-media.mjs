// One-off: copies every Base44-hosted file the site uses into the Supabase "media" bucket (site/),
// so the site no longer depends on Base44. Safe to re-run (existing files are skipped).
//
//   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=... node scripts/migrate-media.mjs
//
// It signs in as your admin user (the bucket only accepts admin uploads), so no secret key is needed.
// Afterwards set VITE_MEDIA_SOURCE=supabase in .env and rebuild.
import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { ASSETS, LEADERS } from "../src/lib/school.js";
import { ILLUSTRATIVE } from "../src/lib/imagery.js";
import { GARMENTS } from "../src/lib/uniform.js";
import { isBase44Media, mediaFileName } from "../src/lib/media.js";

const env = Object.fromEntries(
  (fs.existsSync(".env") ? fs.readFileSync(".env", "utf8") : "").split(/\r?\n/).filter((l) => l.includes("=") && !l.startsWith("#")).map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()]),
);
const url = process.env.VITE_SUPABASE_URL || env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_PUBLISHABLE_KEY;
const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!url || !key || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD (and make sure .env has the Supabase URL and key).");
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false } });
const { error: authError } = await supabase.auth.signInWithPassword({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
if (authError) { console.error("Sign-in failed:", authError.message); process.exit(1); }

const found = new Set();
const walk = (v) => { if (typeof v === "string") { if (isBase44Media(v)) found.add(v); } else if (v && typeof v === "object") Object.values(v).forEach(walk); };
[ASSETS, LEADERS, ILLUSTRATIVE, GARMENTS].forEach(walk);

// Photos and images uploaded through the old admin are stored on the Content rows.
const { data: rows, error: rowsError } = await supabase.from("Content").select("image_url");
if (rowsError) console.warn("Could not read Content rows:", rowsError.message);
(rows ?? []).forEach((r) => walk(r.image_url));

const types = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", mp4: "video/mp4", pdf: "application/pdf" };
let ok = 0, skipped = 0, failed = 0;
for (const src of found) {
  const name = mediaFileName(src);
  const path = `site/${name}`;
  const exists = await fetch(`${url}/storage/v1/object/public/media/${path}`, { method: "HEAD" });
  if (exists.ok) { skipped++; continue; }
  const res = await fetch(src);
  if (!res.ok) { console.warn(`  MISSING at source (${res.status}): ${src}`); failed++; continue; }
  const body = Buffer.from(await res.arrayBuffer());
  const { error } = await supabase.storage.from("media").upload(path, body, { contentType: types[name.split(".").pop().toLowerCase()] ?? "application/octet-stream", upsert: false });
  if (error) { console.warn(`  FAILED ${name}: ${error.message}`); failed++; } else { console.log(`  uploaded ${name}`); ok++; }
}
console.log(`\nDone. ${ok} uploaded, ${skipped} already there, ${failed} failed, ${found.size} files found.`);
if (!failed) console.log("Now add VITE_MEDIA_SOURCE=supabase to .env and rebuild.");
