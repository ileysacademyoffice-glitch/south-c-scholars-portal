import SectionHead from "@/components/site/SectionHead";
import SwatchFill from "@/components/site/uniform/SwatchFill";
import { SWATCHES } from "@/lib/uniform";

// The school's uniform colour system: midnight blue first, maroon for the Playgroup to Grade 6
// sweater and fleece, white and black in support, plus the school tartan of the girls' dress.
export default function ColourSystem() {
  return (
    <section className="site-container py-20 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-end">
        <SectionHead
          eyebrow="Colour system"
          title="Midnight blue, maroon, white, black and the school tartan"
          intro="Midnight blue is the main uniform and sportswear colour, supported by white and black. Playgroup to Grade 6 also wear maroon: the school sweater, the hooded fleece jacket and the waistband of the girls' dress, which is made in the school's navy-and-red tartan. Bright, royal or electric blue is never used."
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {Object.entries(SWATCHES).map(([key, swatch]) => (
            <div key={key} className="overflow-hidden rounded-2xl border border-border bg-card">
              <SwatchFill swatch={swatch} className="h-28 w-full border-b border-border md:h-40" />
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