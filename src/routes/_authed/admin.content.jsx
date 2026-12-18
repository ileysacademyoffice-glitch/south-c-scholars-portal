import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import ContentForm from "@/components/admin/ContentForm";
import { canPublish } from "@/components/admin/publishRules";

export const Route = createFileRoute("/_authed/admin/content")({ head: () => ({ meta: [{ title: "Website content | ILEYS Admin" }] }), component: ContentAdmin });

function ContentAdmin() {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ["content"], queryFn: async () => { const { data, error } = await supabase.from("Content").select("*").order("created_date", { ascending: false }).limit(100); if (error) throw error; return data; } });
  const refresh = () => qc.invalidateQueries({ queryKey: ["content"] });
  const toggle = async (c) => { const { error } = await supabase.from("Content").update({ status: c.status === "published" ? "draft" : "published" }).eq("id", c.id); if (error) alert(error.message); refresh(); };
  const remove = async (c) => { if (confirm("Delete this item?")) { const { error } = await supabase.from("Content").delete().eq("id", c.id); if (error) alert(error.message); refresh(); } };
  return (
    <div>
      <h1 className="text-3xl">Website content</h1>
      <p className="mt-2 text-sm text-muted-foreground">News, staff profiles, achievements, testimonials and photographs. Items identifying a learner cannot be published until written consent is confirmed.</p>
      <ContentForm onSaved={refresh} />
      <div className="mt-8 space-y-3">
        {(data ?? []).map((c) => {
          const check = canPublish(c);
          return (
            <div key={c.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-background p-4">
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs">{c.kind}</span>
              <p className="font-medium">{c.title}</p>
              <span className={`text-xs ${c.status === "published" ? "text-primary" : "text-muted-foreground"}`}>{c.status}</span>
              {!check.ok && <span className="text-xs text-destructive">{check.reason}</span>}
              <div className="ml-auto flex gap-2">
                <Button size="sm" variant="outline" disabled={c.status !== "published" && !check.ok} onClick={() => toggle(c)}>{c.status === "published" ? "Unpublish" : "Publish"}</Button>
                <Button size="sm" variant="ghost" onClick={() => remove(c)}>Delete</Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}