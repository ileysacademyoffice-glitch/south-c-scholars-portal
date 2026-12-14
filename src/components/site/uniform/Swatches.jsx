import SwatchFill from "@/components/site/uniform/SwatchFill";
import { SWATCHES } from "@/lib/uniform";

// The uniform colours for one category and the garments that use them.
export default function Swatches({ items }) {
  return (
    <section className="rounded-3xl border border-border bg-background p-5 md:p-7">
      <h3 className="font-heading text-2xl font-semibold text-navy md:text-3xl">Colour swatches</h3>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ key, uses }) => {
          const swatch = SWATCHES[key];
          return (
            <div key={key} className="flex items-center gap-4 rounded-2xl bg-secondary p-3">
              <SwatchFill swatch={swatch} className="h-14 w-14 shrink-0 rounded-xl ring-1 ring-border" />
              <div>
                <p className="text-sm font-semibold text-navy">{swatch.name}</p>
                <p className="text-xs leading-snug text-muted-foreground">{uses}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}