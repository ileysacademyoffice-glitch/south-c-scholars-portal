import CImg from "@/components/concepts/CImg";
import { AI, REAL } from "@/lib/concepts";

const cap = "absolute inset-x-0 bottom-0 bg-gradient-to-t from-c-navy/90 to-transparent p-5 pt-14 font-c-head text-c-paper";

export default function LifeA() {
  return (
    <section className="bg-c-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-c-navy">
              <span className="h-px w-10 bg-c-gold" />
              Student life
            </p>
            <h2 className="mt-5 font-c-head text-[clamp(2.1rem,4.5vw,3.4rem)] font-semibold leading-[1.05] text-c-navy">
              A rounded education, beyond the classroom
            </h2>
          </div>
          <p className="leading-relaxed text-c-muted md:col-span-5">
            Elected student leaders, educational trips, sport, and swimming and skating off campus. And one day, a graduation the whole school stands for.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-12">
          <figure className="relative md:col-span-7 md:row-span-2">
            <CImg src={REAL.gradRed} alt="ILEYS Academy graduates in red and gold gowns, 2026" className="aspect-[4/3] md:aspect-auto md:h-full" />
            <figcaption className={`${cap} text-2xl`}>Graduation 2026</figcaption>
          </figure>
          <figure className="relative md:col-span-5">
            <CImg src={AI.swim} alt="Illustration of children swimming in lanes" ai className="aspect-[16/10]" />
            <figcaption className={`${cap} text-xl`}>Swimming, off campus</figcaption>
          </figure>
          <figure className="relative md:col-span-5">
            <CImg src={REAL.trip} alt="ILEYS Academy learners and teachers at the National Assembly" className="aspect-[16/10]" />
            <figcaption className={`${cap} text-xl`}>Learning at the National Assembly</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}