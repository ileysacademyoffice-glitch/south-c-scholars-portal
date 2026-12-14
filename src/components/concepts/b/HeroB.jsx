import CImg from "@/components/concepts/CImg";
import HeaderB from "@/components/concepts/b/HeaderB";
import { AI, FACTS } from "@/lib/concepts";

const btn = "px-6 py-4 text-center text-sm font-bold uppercase tracking-[0.12em]";

export default function HeroB() {
  return (
    <>
      <HeaderB />
      <section id="top" className="grid bg-c-navy md:grid-cols-12">
        <div className="px-5 py-16 md:col-span-7 md:px-10 md:py-24 lg:px-16">
          <p className="inline-block bg-c-red px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-c-paper">Admission open all year</p>
          <h1 className="mt-8 font-c-head text-[clamp(3.25rem,9vw,7rem)] font-extrabold uppercase leading-[0.86] tracking-tight text-c-paper c-condensed">
            Knowledge.<br />Faith.<br />Discipline.
          </h1>
          <p className="mt-5 inline-block bg-c-red px-3 py-1.5 font-c-head text-[clamp(1.2rem,2.6vw,2rem)] font-extrabold uppercase leading-none text-c-paper c-condensed">
            A brighter tomorrow.
          </p>
          <p className="mt-7 max-w-md leading-relaxed text-c-paper/75">
            CBC and Islamic education under one roof in South C, Nairobi. Play Group to Grade 8.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#admissions" className={`${btn} bg-c-red text-c-paper`}>Enquire about admission</a>
            <a href="#fees" className={`${btn} border-2 border-c-paper/30 text-c-paper`}>View school fees</a>
          </div>
        </div>
        <div className="relative min-h-[380px] md:col-span-5 md:min-h-0">
          <CImg src={AI.lab} alt="Illustration of pupils using a microscope in a science lab" ai fill className="md:c-diagonal" />
        </div>
      </section>
      <section className="bg-c-red">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          {FACTS.map((f) => (
            <li key={f} className="border-b border-r border-c-paper/20 px-5 py-6 text-xs font-bold uppercase tracking-[0.14em] text-c-paper md:border-b-0 md:text-sm">
              {f}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}