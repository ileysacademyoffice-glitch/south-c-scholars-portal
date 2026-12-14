import SectionHead from "@/components/site/SectionHead";
import { SWATCHES } from "@/lib/uniform";

// The school's uniform colour system: midnight blue first, white and black in support.
export default function ColourSystem() {
  return (
    <section className="site-container py-20 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-end">
        <SectionHead
          eyebrow="Colour system"
          title="Midnight blue, white and black"
          intro="Midnight blue is the main uniform and sportswear colour, supported by white and black. Bright, royal or electric blue is never used."
        />
        <div className="grid grid-cols-3 gap-3">
          {Object.entries(SWATCHES).map(([key, swatch]) => (
            <div key={key} className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className={`h-28 border-b border-border md:h-40 ${swatch.className}`} />
              <div className="p-3 md:p-4">
                <p className="text-sm font-semibold text-navy">{swatch.name}</p>
                <p className="text-xs text-muted-foreground">{swatch.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}