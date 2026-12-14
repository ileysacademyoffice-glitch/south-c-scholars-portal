import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import ConceptDetails from "@/components/concepts/ConceptDetails";
import ConceptPreviews from "@/components/concepts/ConceptPreviews";

export default function ConceptSummary({ c }) {
  return (
    <section id={`concept-${c.id}`} className={`${c.cls} border-b border-c-line py-16 md:py-24`}>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-c-muted">
              Concept {c.letter} · Best for {c.bestFor.toLowerCase()}
            </p>
            <h2 className={`mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-none text-c-navy ${c.headClass}`}>{c.name}</h2>
            <p className="mt-3 text-lg font-medium text-c-ink">{c.title}</p>
            <p className="mt-3 leading-relaxed text-c-muted">{c.idea}</p>
          </div>
          <Link
            to="/concepts/$concept"
            params={{ concept: c.id }}
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-c-navy px-6 py-3 text-sm font-semibold text-c-paper"
          >
            Open full preview <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <ConceptPreviews c={c} />
        <ConceptDetails c={c} />
      </div>
    </section>
  );
}