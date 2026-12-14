import { Check } from "lucide-react";
import CImg from "@/components/concepts/CImg";
import { EX } from "@/components/concepts/exampleStyles";
import { REAL, REQUIREMENTS, STEPS } from "@/lib/concepts";
import { waLink } from "@/lib/school";

export default function AdmissionsExample({ id }) {
  const s = EX[id];
  return (
    <section id="admissions" className={`scroll-mt-12 py-20 md:py-28 ${s.wrap}`}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className={s.eyebrow}><span className={s.rule} />Admissions</p>
        <h2 className={`mt-4 max-w-3xl text-[clamp(2.25rem,5vw,4rem)] ${s.h2}`}>Admission is open throughout the year</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-c-muted">
          Places are subject to available vacancies. Our office guides you from your first enquiry to your child's first day.
        </p>
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <li key={t} className={s.step}>
              <span className={`${s.num} ${s.numColors?.[i] ?? ""}`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={`mt-4 ${s.stepTitle}`}>{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-c-muted">{d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className={`p-7 md:p-10 ${s.card}`}>
            <h3 className={s.cardTitle}>What to bring</h3>
            <ul className="mt-6 space-y-3">
              {REQUIREMENTS.map((r) => (
                <li key={r} className={`flex gap-3 leading-relaxed ${s.cardText}`}>
                  <Check className={`mt-1 h-4 w-4 shrink-0 ${s.check}`} />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <figure className={s.frame}>
            <CImg src={REAL.campus} alt="The ILEYS Academy campus in Akiba 2 Estate, South C" className={s.img} />
          </figure>
        </div>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href="#fees" className={`text-center ${s.btn}`}>View 2026 school fees</a>
          <a href={waLink()} target="_blank" rel="noreferrer" className={`text-center ${s.btn2}`}>Enquire on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}