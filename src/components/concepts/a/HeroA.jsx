import CImg from "@/components/concepts/CImg";
import MastheadA from "@/components/concepts/a/MastheadA";
import { AI, FACTS } from "@/lib/concepts";

const btn = "px-7 py-4 text-xs font-bold uppercase tracking-[0.18em]";

export default function HeroA() {
  return (
    <>
      <MastheadA />
      <section id="top" className="relative isolate overflow-hidden bg-c-navy">
        <CImg
          src={AI.library}
          alt="Illustration of pupils reading in a sunlit library"
          ai
          fill
          className="-z-10"
          veil="bg-gradient-to-b from-c-navy/50 via-c-navy/70 to-c-navy"
        />
        <div className="mx-auto max-w-4xl px-5 pb-16 pt-20 text-center md:pb-24 md:pt-32">
          <div className="flex items-center justify-center gap-3 text-c-gold">
            <span className="h-px w-10 bg-c-gold/70" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em]">Est. 2024 · South C, Nairobi</p>
            <span className="h-px w-10 bg-c-gold/70" />
          </div>
          <h1 className="mt-7 font-c-head text-[clamp(2.9rem,8vw,6.25rem)] font-semibold leading-[0.95] text-c-paper">
            Knowledge. Faith. Discipline.
          </h1>
          <p className="mt-3 font-c-head text-[clamp(1.75rem,4vw,3rem)] italic text-c-gold">A brighter tomorrow.</p>
          <p className="mx-auto mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-c-paper/80">
            The Kenyan Competency-Based Curriculum and a structured Islamic education, united in one school day from Play Group to Grade 8.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#admissions" className={`${btn} bg-c-gold text-c-navy`}>Enquire about admission</a>
            <a href="#academics" className={`${btn} border border-c-paper/40 text-c-paper`}>Discover the school</a>
          </div>
        </div>
        <ul className="mx-auto grid max-w-6xl grid-cols-2 border-t border-c-gold/30 md:grid-cols-4">
          {FACTS.map((f, i) => (
            <li
              key={f}
              className={`border-c-gold/20 px-4 py-5 text-center font-c-head text-lg text-c-paper/90 md:text-xl ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b md:border-b-0" : ""} ${i === 1 ? "md:border-r" : ""}`}
            >
              {f}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}