// Supabase Edge Function (Deno): emails the school office when a new Enquiry row is inserted.
// Triggered by a Database Webhook (see docs/enquiry-alerts.md). Secrets come from `supabase secrets set`,
// never from the browser or the repository.
//
// Required secrets:  RESEND_API_KEY, ENQUIRY_WEBHOOK_SECRET
// Optional secrets:  ALERT_EMAIL_TO (default ileysacademy.office@gmail.com), ALERT_EMAIL_FROM, SITE_URL,
//                    WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID, ALERT_WHATSAPP_TO, WHATSAPP_TEMPLATE
//                    (all four WhatsApp values switch the optional WhatsApp alert on)

const TYPE_LABEL = { admission: "Admission enquiry", visit: "School visit request", general: "General question" };

// Enquiry text comes from the public, so it is escaped before it goes into an email.
export const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const oneLine = (s, max = 200) => String(s ?? "").replace(/[\r\n\t]+/g, " ").trim().slice(0, max);

// Compares without stopping at the first different character.
export function safeEqual(a, b) {
  const x = new TextEncoder().encode(String(a ?? ""));
  const y = new TextEncoder().encode(String(b ?? ""));
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

export function buildEmail(e, siteUrl) {
  const kind = TYPE_LABEL[e.type] ?? "Enquiry";
  const rows = [
    ["Type", kind],
    ["Parent / guardian", e.parent_name],
    ["Phone", e.phone],
    ["Email", e.email],
    ["Class of interest", e.child_grade],
    ["Preferred visit date", e.preferred_date],
    ["Message", e.message],
  ].filter(([, v]) => v);
  const link = siteUrl ? `${siteUrl.replace(/\/+$/, "")}/admin` : "";
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px">
<h2 style="color:#1C2A5F;margin:0 0 12px">New ${esc(kind.toLowerCase())}</h2>
<table style="border-collapse:collapse;width:100%">${rows.map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0">${esc(v)}</td></tr>`).join("")}</table>
${link ? `<p style="margin-top:20px"><a href="${esc(link)}">Open the admin area</a></p>` : ""}
<p style="color:#888;font-size:12px;margin-top:24px">Sent automatically by the ILEYS Academy website.</p></div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + (link ? `\n\nAdmin: ${link}` : "");
  return { subject: oneLine(`New ${kind.toLowerCase()}: ${e.parent_name} (${e.phone})`, 150), html, text };
}

async function sendEmail(env, fetchFn, mail) {
  const res = await fetchFn("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env("RESEND_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env("ALERT_EMAIL_FROM") || "ILEYS Academy Website <onboarding@resend.dev>",
      to: [env("ALERT_EMAIL_TO") || "ileysacademy.office@gmail.com"],
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

// Optional and off unless all four WhatsApp secrets are set. WhatsApp only lets a business start a
// conversation with an APPROVED TEMPLATE message, so WHATSAPP_TEMPLATE must name one with one {{1}} text slot.
async function sendWhatsApp(env, fetchFn, e) {
  const [token, phoneId, to, template] = ["WHATSAPP_TOKEN", "WHATSAPP_PHONE_NUMBER_ID", "ALERT_WHATSAPP_TO", "WHATSAPP_TEMPLATE"].map(env);
  if (!(token && phoneId && to && template)) return;
  const summary = oneLine(`${TYPE_LABEL[e.type] ?? "Enquiry"} from ${e.parent_name}, ${e.phone}`, 300);
  const res = await fetchFn(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", to, type: "template", template: { name: template, language: { code: "en" }, components: [{ type: "body", parameters: [{ type: "text", text: summary }] }] } }),
  });
  if (!res.ok) throw new Error(`WhatsApp ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export async function handle(req, env, fetchFn = fetch) {
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  const expected = env("ENQUIRY_WEBHOOK_SECRET");
  if (!expected) return json({ error: "server_not_configured" }, 500);
  if (!safeEqual(req.headers.get("x-webhook-secret"), expected)) return json({ error: "unauthorized" }, 401);

  let payload;
  try { payload = await req.json(); } catch { return json({ error: "bad_json" }, 400); }
  if (payload?.type !== "INSERT" || payload?.table !== "Enquiry" || !payload?.record) return json({ ok: true, ignored: true });
  if (!env("RESEND_API_KEY")) return json({ error: "email_not_configured" }, 500);

  const e = payload.record;
  try {
    await sendEmail(env, fetchFn, buildEmail(e, env("SITE_URL")));
  } catch (err) {
    console.error("enquiry-alert email failed:", err.message); // the enquiry itself is already saved
    return json({ error: "email_failed" }, 502);
  }
  try { await sendWhatsApp(env, fetchFn, e); } catch (err) { console.error("enquiry-alert whatsapp failed:", err.message); }
  return json({ ok: true });
}

if (typeof Deno !== "undefined") Deno.serve((req) => handle(req, (k) => Deno.env.get(k)));
