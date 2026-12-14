import CImg from "@/components/concepts/CImg";
import { REVIEW } from "@/lib/concepts";

const GROUPS = [
  { title: "Feature: the school's strongest photos", items: REVIEW.keep, ai: false, cols: "md:grid-cols-3" },
  { title: "Retire or demote", items: REVIEW.retire, ai: false, cols: "md:grid-cols-3" },
  { title: "New illustrative photography, always labelled", items: REVIEW.gaps, ai: true, cols: "md:grid-cols-3 lg:grid-cols-5" },
];

export default function PhotoReview() {
  return (
    <section id="photos" className="border-b border-c-line bg-c-surface py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-c-muted">Photography review</p>
        <h2 className="mt-4 max-w-3xl font-c-head text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-tight text-c-ink">
          All 22 school photos reviewed
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-c-muted">
          The strongest genuine photos lead every concept. Weak or repetitive ones are retired, and labelled illustrative photography covers the subjects the school has not photographed yet. The Director and Principal portraits stay, cropped to head and shoulders.
        </p>
        {GROUPS.map((g) => (
          <div key={g.title} className="mt-12">
            <h3 className="font-c-head text-lg font-semibold text-c-ink">{g.title}</h3>
            <div className={`mt-5 grid grid-cols-2 gap-4 ${g.cols}`}>
              {g.items.map((p) => (
                <figure key={p.src}>
                  <CImg src={p.src} alt={p.title} ai={g.ai} className="aspect-[4/3] rounded-lg" />
                  <figcaption className="mt-2.5">
                    <span className="block text-sm font-semibold text-c-ink">{p.title}</span>
                    {p.note && <span className="mt-0.5 block text-xs leading-relaxed text-c-muted">{p.note}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}