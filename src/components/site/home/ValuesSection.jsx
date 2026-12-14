import SectionHead from "@/components/site/SectionHead";
import { SCHOOL } from "@/lib/school";

const DOTS = ["bg-navy", "bg-primary", "bg-accent"];

export default function ValuesSection() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead eyebrow="Vision & values" title="What we raise our learners to be" />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            <span className="font-medium text-navy">Our vision:</span> {SCHOOL.vision} Eight values sit behind every lesson, every assembly and every conversation with a learner.
          </p>
        </div>
        <ul className="mt-10 flex flex-wrap gap-3">
          {SCHOOL.values.map((v, i) => (
            <li key={v} className="flex items-center gap-2.5 rounded-full bg-background px-5 py-2.5 text-[0.9375rem] font-medium text-navy shadow-sm">
              <span className={`h-2 w-2 rounded-full ${DOTS[i % 3]}`} />
              {v}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}