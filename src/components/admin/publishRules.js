// A consent record is usable for the website only while it is on file, signed, not withdrawn,
// and the family agreed to website use. The database enforces the same rule (supabase/phase2.sql).
export const consentUsable = (r) => Boolean(r && !r.withdrawn && r.written_form_received && r.website);

// consents: the MediaConsent rows (or undefined while they are still loading).
export function canPublish(c, consents) {
  if (c.kind === "photo" && !c.image_url) return { ok: false, reason: "Add a photo" };
  if (c.identifies_learner) {
    if (!c.consent_id) return { ok: false, reason: "Link the learner's consent record" };
    if (!consents) return { ok: false, reason: "Checking consent…" };
    const record = consents.find((r) => r.id === c.consent_id);
    if (!record) return { ok: false, reason: "Consent record not found" };
    if (record.withdrawn) return { ok: false, reason: "Consent was withdrawn" };
    if (!record.written_form_received) return { ok: false, reason: "No signed written form on file" };
    if (!record.website) return { ok: false, reason: "Family did not consent to website use" };
    if ((c.kind === "testimonial" || c.kind === "achievement") && !record.names_achievements_testimonials) return { ok: false, reason: "No consent for names, achievements or testimonials" };
  }
  if ((c.kind === "testimonial" || c.kind === "staff") && !c.wording_approved) return { ok: false, reason: "Wording not approved" };
  return { ok: true };
}
