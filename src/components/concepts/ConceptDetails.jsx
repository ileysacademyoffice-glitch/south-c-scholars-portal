import { Check } from "lucide-react";
import CImg from "@/components/concepts/CImg";
import PaletteSwatches from "@/components/concepts/PaletteSwatches";
import TypeSpecimen from "@/components/concepts/TypeSpecimen";

const panel = "rounded-xl border border-c-line bg-c-surface p-6";
const label = "mb-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-c-muted";

export default function ConceptDetails({ c }) {
  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <div className={panel}>
        <p className={label}>Colour palette</p>
        <PaletteSwatches palette={c.palette} />
      </div>
      <div className={panel}>
        <p className={label}>Typography</p>
        <TypeSpecimen c={c} />
      </div>
      <div className={panel}>
        <p className={label}>Proposed hero image</p>
        <CImg src={c.hero} alt={c.heroAlt} ai className="aspect-[4/3] rounded-lg" />
        <p className="mt-4 text-sm leading-relaxed text-c-muted">{c.heroNote}</p>
      </div>
      <div className={panel}>
        <p className={label}>Strengths</p>
        <ul className="space-y-3">
          {c.strengths.map((s) => (
            <li key={s} className="flex gap-2.5 text-sm leading-relaxed text-c-ink">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-c-navy" />
              {s}
            </li>
          ))}
        </ul>
        <p className="mt-5 border-t border-c-line pt-4 text-sm leading-relaxed text-c-muted">
          <span className="font-semibold text-c-ink">Trade-off: </span>
          {c.tradeoff}
        </p>
      </div>
    </div>
  );
}