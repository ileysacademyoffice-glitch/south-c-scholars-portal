import Chip from "@/components/site/Chip";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import { ILLUSTRATIVE } from "@/lib/imagery";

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

export default function IslamicStudies({ photo }) {
  return (
    <section id="islamic" className="scroll-mt-24 bg-secondary">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <div className="absolute -bottom-3 -left-3 h-full w-full rounded-[2rem] bg-accent" />
            <Photo src={photo?.image_url ?? ILLUSTRATIVE.madrasa} alt={photo ? photo.alt_text || photo.title : "Illustration of children reading at wooden stands in a madrasa"} illustrative={!photo} className="aspect-[16/10] rounded-[2rem]" />
          </div>
          <div className="md:col-span-6">
            <Chip tone="gold">Pillar two · Islamic Education</Chip>
            <h2 className="mt-4 font-heading text-[clamp(1.8rem,3.5vw,2.75rem)] font-semibold leading-[1.1] text-navy">Islamic Studies & Arabic</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              A dedicated programme aligned with the Islamic Curriculum Development Council (ICDC) framework, not limited to general Religious Education. It runs through the whole school week, at every level.
            </p>
          </div>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ISLAMIC.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.06} className="h-full">
              <div className="h-full rounded-2xl border-t-4 border-accent bg-background p-5">
                <h3 className="font-heading text-lg font-semibold text-navy">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}