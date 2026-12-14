import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { CONCEPTS } from "@/lib/concepts";

const JUMPS = [["Homepage", "#top"], ["Inner pages", "#academics"], ["Admissions", "#admissions"], ["Fees", "#fees"]];

export default function ConceptBar({ c }) {
  return (
    <div className="concept-board sticky top-0 z-50 border-b border-c-line">
      <div className="mx-auto flex max-w-7xl items-center gap-x-6 gap-y-2 px-5 py-2.5 text-sm md:px-8">
        <Link to="/concepts" className="inline-flex shrink-0 items-center gap-1.5 font-medium text-c-ink">
          <ArrowLeft className="h-4 w-4" /> All concepts
        </Link>
        <span className="truncate font-semibold text-c-ink">Concept {c.letter}: {c.name}</span>
        <nav className="hidden gap-4 text-c-muted md:flex">
          {JUMPS.map(([label, href]) => (
            <a key={href} href={href} className="transition-colors hover:text-c-ink">{label}</a>
          ))}
        </nav>
        <nav className="ml-auto flex shrink-0 gap-1">
          {Object.values(CONCEPTS).map((o) => (
            <Link
              key={o.id}
              to="/concepts/$concept"
              params={{ concept: o.id }}
              aria-label={`Concept ${o.letter}`}
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${o.id === c.id ? "bg-c-ink text-c-surface" : "border border-c-line text-c-ink"}`}
            >
              {o.letter}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}