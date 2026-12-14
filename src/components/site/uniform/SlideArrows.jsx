import { ChevronLeft, ChevronRight } from "lucide-react";

const BASE =
  "inline-flex h-11 items-center gap-2 rounded-full border border-border bg-background text-sm font-medium text-navy transition-colors hover:bg-navy hover:text-navy-foreground";

// Previous and next class buttons, optionally showing the neighbouring class names.
export default function SlideArrows({ prev, next, onPrev, onNext, labelled = false }) {
  const size = labelled ? "px-4" : "w-11 justify-center";
  return (
    <div className={`flex gap-2 ${labelled ? "justify-between" : ""}`}>
      <button type="button" onClick={onPrev} aria-label={`Previous class: ${prev.label}`} className={`${BASE} ${size}`}>
        <ChevronLeft className="h-4 w-4" />
        {labelled && prev.label}
      </button>
      <button type="button" onClick={onNext} aria-label={`Next class: ${next.label}`} className={`${BASE} ${size}`}>
        {labelled && next.label}
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}