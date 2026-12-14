import CImg from "@/components/concepts/CImg";
import { LEADERS, SCHOOL } from "@/lib/school";

export default function LeadersA() {
  return (
    <section className="border-t border-c-line bg-c-paper py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12 md:items-center md:px-8">
        <div className="md:col-span-5">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-c-navy">
            <span className="h-px w-10 bg-c-gold" />
            Leadership
          </p>
          <h2 className="mt-5 font-c-head text-[clamp(2.1rem,4.5vw,3.2rem)] font-semibold leading-[1.05] text-c-navy">
            Led with care, discipline and vision
          </h2>
          <p className="mt-5 font-c-head text-xl italic leading-snug text-c-ink">Our vision: {SCHOOL.vision}</p>
        </div>
        <div className="grid grid-cols-2 gap-6 md:col-span-7 md:gap-10">
          {LEADERS.map((l) => (
            <figure key={l.name} className="text-center">
              <div className="rounded-t-full border border-c-gold/60 p-2">
                <CImg src={l.photo} alt={`${l.name}, ${l.role}`} className="aspect-[3/4] rounded-t-full" imgClass="object-top" />
              </div>
              <figcaption className="mt-4">
                <span className="block font-c-head text-xl font-semibold text-c-navy md:text-2xl">{l.name}</span>
                <span className="mt-1 block text-[11px] uppercase tracking-[0.24em] text-c-muted">{l.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}