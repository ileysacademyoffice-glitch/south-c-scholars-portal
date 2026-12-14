import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import ConsentForm from "@/components/admin/ConsentForm";

export const Route = createFileRoute("/_authed/admin/consents")({ head: () => ({ meta: [{ title: "Media consents | ILEYS Admin" }] }), component: Consents });

const CH = [["website", "Website"], ["social_media", "Social media"], ["print", "Print"], ["names_achievements_testimonials", "Names & achievements"]];

function Consents() {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ["consents"], queryFn: () => base44.entities.MediaConsent.filter({}, { sort: "learner_name", limit: 200 }) });
  const refresh = () => qc.invalidateQueries({ queryKey: ["consents"] });
  const withdraw = async (c) => {
    if (!confirm(`Record withdrawal of all publicity consent for ${c.learner_name}? Remember to unpublish any related website content.`)) return;
    await base44.entities.MediaConsent.update(c.id, { withdrawn: true, withdrawn_date: new Date().toISOString().slice(0, 10), website: false, social_media: false, print: false, names_achievements_testimonials: false });
    refresh();
  };
  return (
    <div>
      <h1 className="text-3xl">Media consents</h1>
      <p className="mt-2 text-sm text-muted-foreground">Record each family's written choices separately per channel. Participation is optional; declining never disadvantages a learner.</p>
      <ConsentForm onSaved={refresh} />
      <div className="mt-8 overflow-x-auto rounded-xl border border-border bg-background">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border text-left"><th className="p-3">Learner</th><th className="p-3">Guardian</th>{CH.map(([, l]) => <th key={l} className="p-3">{l}</th>)}<th className="p-3" /></tr></thead>
          <tbody>
            {(data?.items ?? []).map((c) => (
              <tr key={c.id} className="border-b border-border/60 last:border-0">
                <td className="p-3">{c.learner_name} <span className="text-muted-foreground">{c.grade}</span>{!c.written_form_received && <span className="block text-xs text-destructive">No written form</span>}</td>
                <td className="p-3">{c.guardian_name}</td>
                {CH.map(([k]) => <td key={k} className="p-3">{c[k] ? "Yes" : "No"}</td>)}
                <td className="p-3">{c.withdrawn ? <span className="text-xs text-muted-foreground">Withdrawn {c.withdrawn_date}</span> : <Button size="sm" variant="ghost" onClick={() => withdraw(c)}>Withdraw</Button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}