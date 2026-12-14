import CImg from "@/components/concepts/CImg";
import { ISLAMIC, REAL } from "@/lib/concepts";

export default function IslamicA() {
  return (
    <section className="bg-c-navy py-20 text-c-paper md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-6">
          <p lang="ar" dir="rtl" className="text-left font-c-arabic text-7xl font-bold leading-tight text-c-gold md:text-8xl">اقْرَأْ</p>
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-c-gold">Iqra · “Read”, the first word revealed</p>
          <h2 className="mt-5 font-c-head text-[clamp(2.1rem,4.5vw,3.4rem)] font-semibold leading-[1.05]">
            Islamic education at the heart of every day
          </h2>
          <p className="mt-5 max-w-lg leading-relaxed text-c-paper/75">
            A dedicated programme aligned with the ICDC framework, taught at every level alongside the CBC.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-8">
            {ISLAMIC.map((s) => (
              <li key={s} className="flex items-center gap-3 border-b border-c-paper/10 py-3 text-[0.9375rem]">
                <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-c-gold" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <figure className="md:col-span-6">
          <div className="mx-auto max-w-md rounded-t-full border border-c-gold/40 p-3">
            <CImg src={REAL.quranClass} alt="A Qur'an lesson at ILEYS Academy" className="aspect-[4/5] rounded-t-full" imgClass="object-[center_30%]" />
          </div>
          <figcaption className="mt-4 text-center text-xs uppercase tracking-[0.24em] text-c-paper/60">A Qur'an lesson at ILEYS Academy</figcaption>
        </figure>
      </div>
    </section>
  );
}