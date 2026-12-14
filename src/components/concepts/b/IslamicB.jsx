import CImg from "@/components/concepts/CImg";
import { ISLAMIC, REAL } from "@/lib/concepts";

export default function IslamicB() {
  return (
    <section className="bg-c-surface py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
        <div className="relative pl-4">
          <span className="absolute bottom-8 left-0 top-8 w-4 bg-c-red" />
          <CImg src={REAL.quranClass} alt="A Qur'an lesson at ILEYS Academy" className="aspect-[4/5]" imgClass="object-[center_30%]" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-c-red">Islamic education</p>
          <h2 className="mt-4 font-c-head text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold uppercase leading-[0.9] text-c-navy c-condensed">
            Not an add-on.<br />A full programme.
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-c-muted">
            Every learner studies the Qur'an and the Islamic sciences through the whole school week, aligned with the ICDC framework.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-2">
            {ISLAMIC.map((s) => (
              <li key={s} className="flex items-center gap-3 bg-c-paper px-4 py-3 text-sm font-semibold text-c-navy">
                <span className="h-2 w-2 shrink-0 bg-c-red" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}