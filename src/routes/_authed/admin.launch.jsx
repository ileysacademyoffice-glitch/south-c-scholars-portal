import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authed/admin/launch")({ head: () => ({ meta: [{ title: "Launch checklist | ILEYS Admin" }] }), component: Launch });

const STEPS = [
  ["Domain", "Check whether the school already owns a domain. If not, register a .ac.ke (requires KENIC eligibility documents for schools) or .co.ke in the school's own name and email, then connect it in the app's Domains settings."],
  ["Google Business Profile", "Search Google Maps for “ILEYS Academy Integrated School South C”. If a listing exists, request ownership; only create a new one if none exists. Use the official address and phone numbers."],
  ["Google Search Console", "After publishing on the school domain, add the domain property using the school's Google account and verify it, then submit the site."],
  ["Analytics", "Use the built-in app Analytics, or add Google Analytics under the school's own account once launched (with a cookie consent banner)."],
  ["Social accounts", "Link the school's TikTok and Instagram accounts once active, using school-controlled logins."],
  ["Ownership", "Keep every login under a school administration email, never a personal or developer account. Do not link or copy the unrelated similarly named institution."],
];

function Launch() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl">Digital identity launch checklist</h1>
      <ol className="mt-8 space-y-4">
        {STEPS.map(([t, d], i) => (
          <li key={t} className="rounded-xl border border-border bg-background p-5">
            <p className="font-medium">{i + 1}. {t}</p>
            <p className="mt-1 text-sm text-muted-foreground">{d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}