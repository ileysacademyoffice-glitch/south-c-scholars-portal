import { consentUsable } from "./publishRules.js";
import { SLOT_FALLBACK, SLOT_LEGACY, featured } from "../../lib/imagery.js";

// A published item is really on the site only if it does not identify a learner, or its consent record is valid.
export const onSite = (c, consents) => c.status === "published" && (!c.identifies_learner || consentUsable(consents?.find((r) => r.id === c.consent_id)));

// live: a real photo is showing; blocked: published but consent stops it showing;
// draft: waiting to be published; none: the slot shows its fallback.
export function statusOf(id, items, consents) {
  const mine = items.filter((c) => c.slot === id);
  const shown = items.filter((c) => onSite(c, consents));
  const live = [id, ...(SLOT_LEGACY[id] ?? [])].map((k) => featured(shown, k)).find(Boolean);
  if (live) return { key: "live", text: live.slot === id ? "Real photo live" : "Real photo live (matched by file)", count: mine.length };
  if (mine.some((c) => c.status === "published")) return { key: "blocked", text: "Published but hidden: consent not valid", count: mine.length };
  if (mine.length) return { key: "draft", text: "Draft ready: publish it", count: mine.length };
  return { key: "none", text: `Fallback: ${SLOT_FALLBACK[id]}`, count: 0 };
}
