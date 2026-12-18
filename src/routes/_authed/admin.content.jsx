import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import ContentForm from "@/components/admin/ContentForm";
import SlotStatus from "@/components/admin/SlotStatus";
import { canPublish } from "@/components/admin/publishRules";
import { SLOTS } from "@/lib/imagery";

export const Route = createFileRoute("/_authed/admin/content")({ head: () => ({ meta: [{ title: "Website content | ILEYS Admin" }] }), component: ContentAdmin });

function ContentAdmin() {
  const qc = useQueryClient();
  const [slotFilter, setSlotFilter] = useState(null);
  const [preset, setPreset] = useState(null);
  const scrollTo = (id) => setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  const { data } = useQuery({ queryKey: ["content"], queryFn: async () => { const { data, error } = await supabase.from("Content").select("*").order("created_date", { ascending: false }).limit(100); if (error) throw error; return data; } });
  const { data: consents } = useQuery({ queryKey: ["consent-rules"], queryFn: async () => { const { data, error } = await supabase.from("MediaConsent").select("id, withdrawn, written_form_received, website, names_achievements_testimonials"); if (error) throw error; return data; } });
  const refresh = () => qc.invalidateQueries({ queryKey: ["content"] });
  const toggle = async (c) => { const { error } = await supabase.from("Content").update({ status: c.status === "published" ? "draft" : "published" }).eq("id", c.id); if (error) alert(error.message); refresh(); };
  const remove = async (c) => { if (confirm("Delete this item?")) { const { error } = await supabase.from("Content").delete().eq("id", c.id); if (error) alert(error.message); refresh(); } };
  return (
    <div>
      <h1 className="text-3xl">Website content</h1>
      <p className="mt-2 text-sm text-muted-foreground">News, staff profiles, achievements, testimonials and photographs. Items identifying a learner cannot be published until written consent is confirmed.</p>
      <SlotStatus
        items={data}
        consents={consents}
        activeSlot={slotFilter}
        onFilter={(id) => { setSlotFilter(id); if (id) scrollTo("content-list"); }}
        onAdd={(id) => { setPreset({ slot: id, nonce: Date.now() }); scrollTo("content-form"); }}
      />
      <div id="content-form" className="scroll-mt-6"><ContentForm key={preset?.nonce ?? "blank"} preset={preset} onSaved={refresh} /></div>
      <div id="content-list" className="mt-8 scroll-mt-6 space-y-3">
        {slotFilter && (
          <div className="flex items-center justify-between rounded-xl bg-secondary px-4 py-2 text-sm">
            <span>Showing items for this photo slot only.</span>
            <Button size="sm" variant="ghost" onClick={() => setSlotFilter(null)}>Show all</Button>
          </div>
        )}
        {(data ?? []).filter((c) => !slotFilter || c.slot === slotFilter).map((c) => {
          const check = canPublish(c, consents);
          return (
            <div key={c.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-background p-4">
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs">{c.kind}</span>
              {c.slot && <span className="rounded-full bg-accent/25 px-2.5 py-0.5 text-xs">{SLOTS.find(([id]) => id === c.slot)?.[1] ?? c.slot}</span>}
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