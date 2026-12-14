import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";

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

function Academics() {
  return (
    <>
      <PageHero eyebrow="Academics" title="Two curricula, one well-rounded learner" intro="Learners follow the full Kenyan Competency-Based Curriculum alongside a structured Islamic education programme aligned with the Islamic Curriculum Development Council (ICDC) framework." />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.2em] text-accent">Pillar one</p>
          <h2 className="mt-3 text-3xl">Competency-Based Curriculum (CBC)</h2>
          <p className="mt-4 text-muted-foreground">The prescribed learning areas for each level, from Play Group, PP1 and PP2 through Grade 1 to Grade 8. Learners study in English, Kiswahili and Arabic.</p>
          <ul className="mt-6 space-y-2.5">{CBC.map((s) => <li key={s} className="flex gap-3 border-b border-border/60 pb-2.5"><span className="text-accent">◆</span>{s}</li>)}</ul>
        </div>
        <div className="rounded-3xl bg-primary p-8 text-primary-foreground md:p-10">
          <p className="text-xs uppercase tracking-[0.2em] opacity-70">Pillar two</p>
          <h2 className="mt-3 text-3xl">Islamic Studies & Arabic</h2>
          <p className="mt-4 opacity-80">A dedicated programme, not limited to general Religious Education.</p>
          <dl className="mt-6 space-y-4">{ISLAMIC.map(([t, d]) => <div key={t}><dt className="font-heading text-lg">{t}</dt><dd className="text-sm opacity-80">{d}</dd></div>)}</dl>
        </div>
      </section>
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center">
          <h2 className="text-3xl">How we teach</h2>
          <p className="mt-5 text-lg text-muted-foreground">Our approach is learner-centred, building knowledge, understanding, practical competencies and good character through interactive and hands-on learning.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}