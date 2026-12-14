import CImg from "@/components/concepts/CImg";
import { AI } from "@/lib/concepts";

const ITEMS = [
  {
    n: "I",
    title: "The Competency-Based Curriculum",
    text: "The full Kenyan CBC from Play Group to Grade 8, taught through practical, learner-centred lessons in English, Kiswahili and Arabic.",
    img: AI.ict,
    alt: "Illustration of a teacher helping a pupil in an ICT lab",
    fx: 0.62,
    href: "#academics",
  },
  {
    n: "II",
    title: "Structured Islamic Education",
    text: "Qur'an, Tajweed, Arabic, Fiqh, Seerah and Tarbiyah as a dedicated programme, taught at every level.",
    img: AI.quran,
    alt: "Illustration of a Qur'an on a carved wooden stand",
    href: "#islamic",
  },
];

export default function FoundationsA() {
  return (
    <section className="bg-c-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-c-gold" />
          <span className="h-2 w-2 rotate-45 bg-c-gold" />
          <span className="h-px w-12 bg-c-gold" />
        </div>
        <h2 className="mt-6 text-center font-c-head text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.05] text-c-navy">
          Two foundations, one school day
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-[1.0625rem] leading-relaxed text-c-muted">
          Faith and learning are not separate here. They shape the same day, from the first lesson to the last.
        </p>
        <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-16">
          {ITEMS.map((it) => (
            <article key={it.n} className="text-center">
              <div className="mx-auto max-w-sm rounded-t-full border border-c-gold/60 p-2.5">
                <CImg src={it.img} alt={it.alt} ai tagAt="bottom" fx={it.fx} fy={it.fx ? 0.5 : undefined} className="aspect-[4/5] rounded-t-full" />
              </div>
              <p className="mt-7 font-c-head text-3xl italic text-c-gold">{it.n}</p>
              <h3 className="mt-1 font-c-head text-[1.9rem] font-semibold leading-tight text-c-navy">{it.title}</h3>
              <p className="mx-auto mt-3 max-w-md leading-relaxed text-c-muted">{it.text}</p>
              <a href={it.href} className="mt-5 inline-block border-b-2 border-c-gold pb-1 text-xs font-bold uppercase tracking-[0.18em] text-c-navy">
                Explore
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}