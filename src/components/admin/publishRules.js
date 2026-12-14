export function canPublish(c) {
  if (c.kind === "photo" && !c.image_url) return { ok: false, reason: "Add a photo" };
  if (c.identifies_learner && !c.consent_confirmed) return { ok: false, reason: "Learner consent not confirmed" };
  if ((c.kind === "testimonial" || c.kind === "staff") && !c.wording_approved) return { ok: false, reason: "Wording not approved" };
  return { ok: true };
}