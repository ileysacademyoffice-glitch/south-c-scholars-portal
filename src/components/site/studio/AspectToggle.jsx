import { Label } from "@/components/ui/label";
import { ASPECTS } from "@/lib/video-studio";

export default function AspectToggle({ value, onChange }) {
  return (
    <div>
      <Label>Aspect ratio</Label>
      <div role="group" aria-label="Aspect ratio" className="mt-2 grid grid-cols-2 gap-2">
        {ASPECTS.map((aspect) => {
          const active = aspect.id === value;
          return (
            <button
              key={aspect.id}
              type="button"
              onClick={() => onChange(aspect.id)}
              aria-pressed={active}
              className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                active
                  ? "border-navy bg-navy text-navy-foreground"
                  : "border-border bg-background text-foreground hover:border-navy/40"
              }`}
            >
              <span className="block text-sm font-semibold">{aspect.label}</span>
              <span className={`block text-xs ${active ? "text-navy-foreground/70" : "text-muted-foreground"}`}>
                {aspect.id} · {aspect.note}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}