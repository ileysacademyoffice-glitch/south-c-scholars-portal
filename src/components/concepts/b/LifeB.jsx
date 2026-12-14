import CImg from "@/components/concepts/CImg";
import { AI, REAL } from "@/lib/concepts";

const CARDS = [
  { img: AI.swim, ai: true, label: "Off campus", title: "Swimming", alt: "Illustration of children swimming in lanes" },
  { img: AI.skate, ai: true, label: "Off campus", title: "Skating", alt: "Illustration of a girl roller skating" },
  { img: REAL.gradRed, ai: false, label: "Class of 2026", title: "Graduation", alt: "ILEYS Academy graduates in red and gold gowns" },
];
const ROLES = ["School President", "Student Senators", "Class Captains", "Class Secretaries", "Islamic Department Representatives"];

export default function LifeB() {
  return (
    <section className="bg-c-navy py-20 text-c-paper md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="font-c-head text-[clamp(2.6rem,6vw,5rem)] font-extrabold uppercase leading-[0.9] c-condensed">
          Life at ILEYS<br />never stands still.
        </h2>
        <span className="mt-6 block h-2 w-24 bg-c-red" />
        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {CARDS.map((c) => (
            <figure key={c.title} className="relative aspect-[3/4]">
              <CImg src={c.img} alt={c.alt} ai={c.ai} fill veil="bg-gradient-to-t from-c-navy via-c-navy/10 to-transparent" />
              <span className="absolute left-0 top-5 bg-c-red px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]">{c.label}</span>
              <figcaption className="absolute inset-x-0 bottom-0 p-6 font-c-head text-4xl font-extrabold uppercase c-condensed">{c.title}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-xs font-bold uppercase tracking-[0.2em] text-c-paper/60">Learners who lead</span>
          {ROLES.map((r) => (
            <span key={r} className="border border-c-paper/25 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em]">{r}</span>
          ))}
        </div>
      </div>
    </section>
  );
}