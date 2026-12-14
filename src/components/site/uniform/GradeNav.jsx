import SlideArrows from "@/components/site/uniform/SlideArrows";
import { CATEGORIES, GRADES } from "@/lib/uniform";

const N = GRADES.length;
const GROUPS = ["A", "B"].map((key) => ({
  key,
  grades: GRADES.map((grade, i) => ({ ...grade, i })).filter((grade) => grade.category === key),
}));

// Class picker: every class grouped by uniform category, plus previous and next.
export default function GradeNav({ index, onSelect }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-4 md:p-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          Class <span className="font-semibold text-navy">{index + 1}</span> of {N}
        </p>
        <SlideArrows
          prev={GRADES[(index - 1 + N) % N]}
          next={GRADES[(index + 1) % N]}
          onPrev={() => onSelect(index - 1)}
          onNext={() => onSelect(index + 1)}
        />
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_auto]">
        {GROUPS.map(({ key, grades }) => (
          <div key={key}>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {CATEGORIES[key].label} · {CATEGORIES[key].name}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {grades.map((grade) => (
                <button
                  key={grade.id}
                  type="button"
                  onClick={() => onSelect(grade.i)}
                  aria-pressed={grade.i === index}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    grade.i === index ? "bg-navy text-navy-foreground" : "bg-secondary text-foreground/75 hover:bg-navy/10 hover:text-navy"
                  }`}
                >
                  {grade.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}