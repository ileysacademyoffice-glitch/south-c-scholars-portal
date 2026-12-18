import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/_authed/admin/")({ head: () => ({ meta: [{ title: "Enquiries | ILEYS Admin" }] }), component: Enquiries });

function Enquiries() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["enquiries"], queryFn: async () => { const { data, error } = await supabase.from("Enquiry").select("*").order("created_date", { ascending: false }).limit(100); if (error) throw error; return data; } });
  const setStatus = async (id, status) => { const { error } = await supabase.from("Enquiry").update({ status }).eq("id", id); if (error) { alert(error.message); return; } qc.invalidateQueries({ queryKey: ["enquiries"] }); };
  const items = data ?? [];
  return (
    <div>
      <h1 className="text-3xl">Enquiries</h1>
      {isLoading && <p className="mt-6 text-muted-foreground">Loading…</p>}
      {!isLoading && !items.length && <p className="mt-6 text-muted-foreground">No enquiries yet.</p>}
      <div className="mt-6 space-y-3">
        {items.map((e) => (
          <div key={e.id} className="rounded-xl border border-border bg-background p-5">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-medium">{e.parent_name}</p>
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs">{e.type}</span>
              <span className="text-xs text-muted-foreground">{new Date(e.created_date).toLocaleString("en-GB", { timeZone: "Africa/Nairobi" })}</span>
              <select value={e.status} onChange={(ev) => setStatus(e.id, ev.target.value)} className="ml-auto rounded-md border border-input bg-background px-2 py-1 text-sm">
                {["new", "contacted", "closed"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <p className="mt-2 text-sm"><a href={`tel:${e.phone}`} className="underline">{e.phone}</a>{e.email && ` · ${e.email}`}{e.child_grade && ` · ${e.child_grade}`}{e.preferred_date && ` · Visit: ${e.preferred_date}`}</p>
            {e.message && <p className="mt-2 text-sm text-muted-foreground">{e.message}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}