import { CONCEPTS } from "@/lib/concepts";

const POINTS = [
  "For a school founded in 2024, the website's first job is to earn trust. Concept A gives ILEYS Academy the presence of an established private institution: deep navy for authority, gold for distinction, calm serif typography, and arch-framed photography that gives Islamic education a dignified home. The crest's red shield becomes its natural accent.",
  "From Concept C, I would add a quiet colour identity for each section, exactly as your brief describes: Academics in navy with controlled red, Islamic Education in navy and warm gold, Student Life with brighter photography and red accents, and Admissions and Fees in clear, high-contrast navy.",
  "Concept B is the strongest choice if energy and enquiries matter most, but red at that scale is harder to keep premium across every page.",
];

export default function Recommendation() {
  return (
    <section id="recommendation" className="bg-c-paper py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-c-muted">Recommendation</p>
          <h2 className="mt-4 font-c-head text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-tight text-c-ink">
            Concept A as the foundation, with Concept C's section colours
          </h2>
          <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-c-muted">
            {POINTS.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-c-line bg-c-surface p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-c-muted">At a glance</p>
            <ul className="mt-2 divide-y divide-c-line">
              {Object.values(CONCEPTS).map((c) => (
                <li key={c.id} className="flex items-baseline justify-between gap-4 py-4">
                  <span>
                    <span className="block font-semibold text-c-ink">{c.letter}. {c.name}</span>
                    <span className="block text-sm text-c-muted">{c.title}</span>
                  </span>
                  <span className="shrink-0 text-right text-sm font-medium text-c-ink">{c.bestFor}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-c-muted">
            Choose A, B or C, or tell me which parts to combine. The approved direction will then be applied to every page with all forms and links kept working, and nothing will be published without your go-ahead.
          </p>
        </div>
      </div>
    </section>
  );
}