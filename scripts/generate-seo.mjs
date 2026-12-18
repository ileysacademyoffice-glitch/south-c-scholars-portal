// Runs before every build: writes public/robots.txt, and public/sitemap.xml when the site's public
// address is known (VITE_SITE_URL in .env or the environment, e.g. https://www.yourschool.ac.ke).
import fs from "node:fs";

const env = Object.fromEntries(
  (fs.existsSync(".env") ? fs.readFileSync(".env", "utf8") : "").split(/\r?\n/).filter((l) => l.includes("=") && !l.startsWith("#")).map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()]),
);
const site = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || "").replace(/\/+$/, "");
const PAGES = ["/", "/about", "/academics", "/admissions", "/fees", "/uniform", "/campus-life", "/news", "/contact", "/enquire", "/privacy"];

fs.mkdirSync("public", { recursive: true });
const robots = ["User-agent: *", "Allow: /", "Disallow: /admin", "Disallow: /login", "Disallow: /forgot-password", "Disallow: /reset-password", ...(site ? ["", `Sitemap: ${site}/sitemap.xml`] : [])];
fs.writeFileSync("public/robots.txt", robots.join("\n") + "\n");

if (site) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = PAGES.map((p) => `  <url><loc>${site}${p === "/" ? "/" : p}</loc><lastmod>${today}</lastmod></url>`).join("\n");
  fs.writeFileSync("public/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  console.log("SEO: wrote robots.txt and sitemap.xml for " + site);
} else {
  fs.rmSync("public/sitemap.xml", { force: true });
  console.log("SEO: wrote robots.txt (set VITE_SITE_URL to also generate sitemap.xml)");
}
