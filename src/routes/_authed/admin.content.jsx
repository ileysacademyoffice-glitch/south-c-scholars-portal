import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import ContentForm from "@/components/admin/ContentForm";
import { canPublish } from "@/components/admin/publishRules";

export const Route = createFileRoute("/_authed/admin/content")({ head: () => ({ meta: [{ title: "Website content | ILEYS Admin" }] }), component: ContentAdmin });

function ContentAdmin() {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ["content"], queryFn: () => base44.entities.Content.filter({}, { sort: "-created_date", limit: 100 }) });
  const refresh = () => qc.invalidateQueries({ queryKey: ["content"] });
  const toggle = async (c) => { await base44.entities.Content.update(c.id, { status: c.status === "published" ? "draft" : "published" }); refresh(); };
  const remove = async (c) => { if (confirm("Delete this item?")) { await base44.entities.Content.delete(c.id); refresh(); } };
  return (
    <div>
      <h1 className="text-3xl">Website content</h1>
      <p className="mt-2 text-sm text-muted-foreground">News, staff profiles, achievements, testimonials and photographs. Items identifying a learner cannot be published until written consent is confirmed.</p>
      <ContentForm onSaved={refresh} />
      <div className="mt-8 space-y-3">
        {(data?.items ?? []).map((c) => {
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