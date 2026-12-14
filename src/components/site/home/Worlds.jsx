import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Chip from "@/components/site/Chip";
import Eyebrow from "@/components/site/Eyebrow";
import Photo from "@/components/site/Photo";
import { ILLUSTRATIVE } from "@/lib/imagery";
import { TONES } from "@/lib/tones";

const WORLDS = [
  {
    label: "Academics", tone: "navy", to: "/academics", img: ILLUSTRATIVE.ict, alt: "Illustration of pupils learning in an ICT lab",
    title: "A modern CBC classroom", text: "Practical, learner-centred lessons from Play Group to Grade 8, supported by science and ICT laboratories.",
    items: ["English", "Kiswahili", "Mathematics", "Science & Technology"],
  },
  {
    label: "Islamic Education", tone: "gold", to: "/academics", hash: "islamic", img: ILLUSTRATIVE.quran, alt: "Illustration of a Qur'an on a carved wooden stand",
    title: "Faith at the heart of the day", text: "A dedicated programme at every level, aligned with the ICDC framework.",
    items: ["Qur'an & Hifdh", "Tajweed", "Arabic", "Tarbiyah"],
  },
  {
    label: "Student Life", tone: "red", to: "/campus-life", img: ILLUSTRATIVE.skate, alt: "Illustration of a girl roller skating",
    title: "Confident, active learners", text: "Sport, off-campus swimming and skating, educational trips and elected student leadership.",
    items: ["Football", "Swimming", "Skating", "Leadership"],
  },
];

export default function Worlds() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Eyebrow>One school, three worlds</Eyebrow>
        <h2 className="mt-2 max-w-2xl font-heading text-[clamp(2.2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] text-navy">
          Everything your child needs, in one school day
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {WORLDS.map((w) => (
            <Link key={w.label} to={w.to} hash={w.hash} className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-shadow hover:shadow-lg">
              <div className={`h-1.5 ${TONES[w.tone].block}`} />
              <Photo src={w.img} alt={w.alt} illustrative className="aspect-[4/3]" />
              <div className="flex flex-1 flex-col p-6">
                <Chip tone={w.tone} className="w-fit">{w.label}</Chip>
                <h3 className="mt-4 font-heading text-2xl font-semibold text-navy">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {w.items.map((i) => (
                    <li key={i} className="rounded-full border border-border px-2.5 py-1 text-xs">{i}</li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-navy">
                  Explore <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}