import CImg from "@/components/concepts/CImg";
import { AI } from "@/lib/concepts";

const WORLDS = [
  {
    label: "Academics", bar: "bg-c-navy", chip: "bg-c-navy/10 text-c-navy", img: AI.ict,
    alt: "Illustration of pupils learning in an ICT lab", title: "A modern CBC classroom",
    text: "Practical, learner-centred lessons, supported by science and ICT laboratories.",
    items: ["English", "Kiswahili", "Mathematics", "Science & Technology"],
  },
  {
    label: "Islamic Education", bar: "bg-c-gold", chip: "bg-c-gold/20 text-c-ink", img: AI.quran,
    alt: "Illustration of a Qur'an on a carved wooden stand", title: "Faith at the heart of the day",
    text: "A dedicated programme at every level, aligned with the ICDC framework.",
    items: ["Qur'an & Hifdh", "Tajweed", "Arabic", "Tarbiyah"],
  },
  {
    label: "Student Life", bar: "bg-c-red", chip: "bg-c-red/10 text-c-red", img: AI.skate,
    alt: "Illustration of a girl roller skating", title: "Confident, active learners",
    text: "Sport, off-campus swimming and skating, educational trips and student leadership.",
    items: ["Football", "Swimming", "Skating", "Leadership"],
  },
];

export default function WorldsC() {
  return (
    <section className="bg-c-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="font-c-accent text-2xl italic text-c-red">One school, three worlds</p>
        <h2 className="mt-2 max-w-2xl font-c-head text-[clamp(2.2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] tracking-tight text-c-navy">
          Every part of the day has its own colour
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {WORLDS.map((w) => (
            <article key={w.label} className="overflow-hidden rounded-3xl bg-c-paper">
              <div className={`h-1.5 ${w.bar}`} />
              <CImg src={w.img} alt={w.alt} ai className="aspect-[4/3]" />
              <div className="p-6">
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${w.chip}`}>{w.label}</span>
                <h3 className="mt-4 font-c-head text-2xl font-semibold text-c-navy">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-c-muted">{w.text}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {w.items.map((i) => (
                    <li key={i} className="rounded-full border border-c-line px-2.5 py-1 text-xs text-c-ink">{i}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}