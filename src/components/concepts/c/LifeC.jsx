import CImg from "@/components/concepts/CImg";
import { AI, REAL } from "@/lib/concepts";
import { LEADERS } from "@/lib/school";

const PHOTOS = [
  { src: REAL.trip, title: "At the National Assembly", dot: "bg-c-navy" },
  { src: REAL.gradRed, title: "Graduation 2026", dot: "bg-c-red" },
  { src: REAL.election, title: "Student elections", dot: "bg-c-gold" },
  { src: AI.swim, title: "Swimming, off campus", dot: "bg-c-red", ai: true },
];

export default function LifeC() {
  return (
    <section className="bg-c-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="font-c-head text-[clamp(2.2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] tracking-tight text-c-navy">
            Life at <span className="font-c-accent font-normal italic text-c-red">ILEYS</span>
          </h2>
          <p className="max-w-md text-c-muted">Real moments from the school year, alongside the activities learners enjoy beyond the classroom.</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {PHOTOS.map((p) => (
            <figure key={p.title}>
              <CImg src={p.src} alt={p.title} ai={p.ai} className="aspect-[4/3] rounded-2xl" />
              <figcaption className="mt-3 flex items-center gap-2 text-sm font-medium text-c-ink">
                <span className={`h-2 w-2 shrink-0 rounded-full ${p.dot}`} />
                {p.title}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-6 rounded-3xl bg-c-surface p-6 md:p-8">
          <p className="mr-auto font-c-head text-xl font-semibold text-c-navy">Led by</p>
          {LEADERS.map((l) => (
            <div key={l.name} className="flex items-center gap-3">
              <CImg src={l.photo} alt={`${l.name}, ${l.role}`} className="h-14 w-14 shrink-0 rounded-full" imgClass="object-top" />
              <div>
                <p className="font-medium text-c-ink">{l.name}</p>
                <p className="text-sm text-c-muted">{l.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}