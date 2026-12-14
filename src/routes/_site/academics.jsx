import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import Eyebrow from "@/components/site/Eyebrow";
import Reveal from "@/components/site/Reveal";
import { ASSETS } from "@/lib/school";

export const Route = createFileRoute("/_site/academics")({
  head: () => ({ meta: [{ title: "Academics: CBC & Islamic Education | ILEYS Academy, South C" }, { name: "description", content: "Our integrated programme combines the Kenyan Competency-Based Curriculum with structured Islamic studies: Qur'an, Tajweed, Arabic, Fiqh, Hadith, Seerah and Tarbiyah." }] }),
  component: Academics,
});

const CBC = ["English", "Kiswahili", "Mathematics", "Science and Technology", "Social Studies", "Environmental Activities (where applicable)", "Creative Arts", "Agriculture and other CBC learning areas", "Physical and Health Education"];
const ISLAMIC = [
  ["Qur'an & Hifdh", "Reading, recitation, memorisation (Hifdh) and understanding."],
  ["Tajweed", "The rules of correct Qur'anic pronunciation and recitation."],
  ["Arabic Language", "Reading, writing, grammar, vocabulary and comprehension."],
  ["Tawheed (Aqeedah)", "Islamic beliefs and the foundations of faith."],
  ["Fiqh", "Islamic jurisprudence: worship and practical religious rulings."],
  ["Hadith", "The teachings and traditions of Prophet Muhammad (PBUH)."],
  ["Seerah", "The life and teachings of Prophet Muhammad (PBUH)."],
  ["Tarbiyah", "Islamic upbringing: manners, discipline and character."],
  ["Qisas", "Stories of the Prophets and lessons from Islamic history."],
];
const APPROACH = [
  ["Learner-centred", "Learners are active in the lesson, not only listening to it."],
  ["Practical", "Competencies are built through hands-on, interactive work."],
  ["Character first", "Knowledge is paired with manners, discipline and responsibility."],
];

function Academics() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Two curricula, one well-rounded learner"
        intro="Learners follow the full Kenyan Competency-Based Curriculum alongside a structured Islamic education programme aligned with the Islamic Curriculum Development Council (ICDC) framework."
        image={ASSETS.corridor}
        imageAlt="Learners at work in an ILEYS Academy classroom"
      />

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Eyebrow>Pillar one</Eyebrow>
            <h2 className="mt-4 font-heading text-[clamp(1.8rem,3.5vw,2.75rem)] font-medium leading-[1.1]">Competency-Based Curriculum</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              The prescribed learning areas for each level, from Play Group, PP1 and PP2 through Grade 1 to Grade 8. Learners study in English, Kiswahili and Arabic.
            </p>
          </div>
          <ul className="md:col-span-7">
            {CBC.map((s, i) => (
              <li key={s} className="flex items-baseline gap-4 border-b border-border py-3.5 last:border-0">
                <span className="w-6 shrink-0 font-heading text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[0.9375rem] font-medium">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary/70">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <div className="grid gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-5 md:order-2">
              <Eyebrow>Pillar two</Eyebrow>
              <h2 className="mt-4 font-heading text-[clamp(1.8rem,3.5vw,2.75rem)] font-medium leading-[1.1]">Islamic Studies & Arabic</h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                A dedicated programme, not limited to general Religious Education. It runs through the whole school week, at every level.
              </p>
            </div>
            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 md:col-span-7 md:order-1 lg:grid-cols-3">
              {ISLAMIC.map(([t, d], i) => (
                <Reveal key={t} delay={(i % 3) * 0.06}>
                  <div className="border-t border-accent/60 pt-4">
                    <h3 className="font-heading text-lg leading-snug">{t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-5">
              <Eyebrow tone="light">How we teach</Eyebrow>
              <h2 className="mt-4 font-heading text-[clamp(1.8rem,3.5vw,2.75rem)] font-medium leading-[1.1] text-navy-foreground">
                Knowledge, understanding, competencies and good character
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-3 md:col-span-7">
              {APPROACH.map(([t, d]) => (
                <div key={t} className="border-t border-navy-foreground/25 pt-4">
                  <h3 className="font-heading text-lg text-navy-foreground">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-foreground/75">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}