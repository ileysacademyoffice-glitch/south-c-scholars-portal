import { Camera, CheckCircle2, Clock, ImageOff, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { statusOf } from "@/components/admin/slotLogic";
import { SLOTS } from "@/lib/imagery";

const LOOK = {
  live: { icon: CheckCircle2, cls: "border-primary/40 bg-primary/5", tone: "text-primary" },
  draft: { icon: Clock, cls: "border-accent bg-accent/10", tone: "text-accent-foreground" },
  blocked: { icon: ShieldAlert, cls: "border-destructive/40 bg-destructive/5", tone: "text-destructive" },
  none: { icon: ImageOff, cls: "border-border bg-background", tone: "text-muted-foreground" },
};

// items: all Content rows; consents: the MediaConsent rows; activeSlot: the current list filter.
export default function SlotStatus({ items, consents, activeSlot, onFilter, onAdd }) {
  const rows = SLOTS.map(([id, label]) => ({ id, label, s: statusOf(id, items ?? [], consents) }));
  const live = rows.filter((r) => r.s.key === "live").length;
  return (
    <section className="mt-8">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h2 className="font-heading text-xl font-semibold">Photo slots</h2>
        <p className="text-sm text-muted-foreground">{live} of {rows.length} show a real photo. The rest show the fallback until a photo is published in that slot.</p>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(({ id, label, s }) => {
          const look = LOOK[s.key];
          return (
            <div key={id} className={`flex flex-col rounded-xl border p-4 ${look.cls} ${activeSlot === id ? "ring-2 ring-navy" : ""}`}>
              <p className="text-sm font-medium">{label}</p>
              <p className={`mt-1 flex items-start gap-1.5 text-xs ${look.tone}`}><look.icon className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />{s.text}</p>
              <div className="mt-3 flex flex-wrap gap-2 pt-1">
                {s.count > 0 && <Button size="sm" variant="outline" onClick={() => onFilter(activeSlot === id ? null : id)}>{activeSlot === id ? "Show all" : s.key === "draft" ? "Review & publish" : "View / edit"}</Button>}
                <Button size="sm" variant="ghost" onClick={() => onAdd(id)}><Camera className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />{s.key === "live" ? "Replace" : "Add photo"}</Button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
