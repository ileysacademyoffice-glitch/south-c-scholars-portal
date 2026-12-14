import { Download } from "lucide-react";
import { EX } from "@/components/concepts/exampleStyles";
import { ADMISSION_FEES, MEALS, TERM_FEES } from "@/lib/concepts";
import { ASSETS } from "@/lib/school";

const TABLES = [
  ["One-time admission fee", "Paid once on admission", ADMISSION_FEES],
  ["School fees per term", "Compulsory tuition", TERM_FEES],
];

export default function FeesExample({ id }) {
  const s = EX[id];
  return (
    <section id="fees" className={`scroll-mt-12 py-20 md:py-28 ${s.alt}`}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={s.eyebrow}><span className={s.rule} />School fees · 2026</p>
            <h2 className={`mt-4 text-[clamp(2.25rem,5vw,4rem)] ${s.h2}`}>The 2026 fee structure</h2>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-c-muted">Termly fees from</p>
            <p className={`mt-2 ${s.big}`}>KSh 30,000</p>
          </div>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {TABLES.map(([title, note, rows], t) => (
            <div key={title} className={s.tableWrap}>
              <table className="w-full text-left">
                <caption className={`px-6 py-5 text-left ${s.tableHeads[t]}`}>
                  <span className={`block ${s.tableTitle}`}>{title}</span>
                  <span className="mt-1 block text-[11px] uppercase tracking-[0.18em] opacity-75">{note}</span>
                </caption>
                <thead className="sr-only">
                  <tr><th scope="col">Level</th><th scope="col">Amount</th></tr>
                </thead>
                <tbody>
                  {rows.map(([k, v]) => (
                    <tr key={k} className={s.row}>
                      <th scope="row" className="px-6 py-4 text-left text-[0.9375rem] font-medium text-c-ink">{k}</th>
                      <td className="px-6 py-4 text-right">
                        <span className={v === "FREE" ? s.free : s.value}>{v === "FREE" ? "Free" : v}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
        <div className={`mt-6 p-7 md:p-10 ${s.tableWrap}`}>
          <p className={s.eyebrow}><span className={s.rule} />Optional</p>
          <h3 className={`mt-3 ${s.mealTitle}`}>School meals</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {MEALS.map(([k, v]) => (
              <div key={k} className={s.meal}>
                <p className="text-sm text-c-muted">{k}</p>
                <p className={`mt-1 ${s.value}`}>{v}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-c-muted">
            School transport is charged separately. Meal estimates assume about 20 school days a month and 60 a term.
          </p>
          <a href={ASSETS.brochure} target="_blank" rel="noreferrer" className={`mt-6 inline-flex items-center gap-2 ${s.btn2}`}>
            <Download className="h-4 w-4" /> Download the 2026 brochure
          </a>
        </div>
      </div>
    </section>
  );
}