import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import Chip from "@/components/site/Chip";
import Eyebrow from "@/components/site/Eyebrow";
import IslamicStudies from "@/components/site/academics/IslamicStudies";
import { ILLUSTRATIVE, featured, realOrAny } from "@/lib/imagery";
import { listPublished } from "@/lib/server-fns";

export const Route = createFileRoute("/_site/academics")({
  loader: () => listPublished({ data: { kinds: ["photo"] } }),
  head: () => ({ meta: [{ title: "Academics: CBE & Islamic Education | ILEYS Academy, South C" }, { name: "description", content: "Our integrated programme combines the Kenyan Competency-Based Education (CBE) curriculum with structured Islamic studies: Qur'an, Tajweed, Arabic, Fiqh, Hadith, Seerah and Tarbiyah." }] }),
  component: Academics,
});

const CBE = ["English", "Kiswahili", "Mathematics", "Science and Technology", "Social Studies", "Environmental Activities (where applicable)", "Creative Arts", "Agriculture and other CBE learning areas", "Physical and Health Education"];
const APPROACH = [
  ["Learner-centred", "Learners are active in the lesson, not only listening to it."],
  ["Practical", "Competencies are built through hands-on, interactive work."],
  ["Character first", "Knowledge is paired with manners, discipline and responsibility."],
];
const BARS = ["border-accent", "border-primary", "border-navy-foreground/60"];

function Academics() {
  const photos = Route.useLoaderData();
  const quran = featured(photos, "quran-class") ?? featured(photos, "quranClass");
  const hero = realOrAny(photos, ["academics-hero"], { src: ILLUSTRATIVE.lab, alt: "Illustration of pupils using a microscope in a science lab" }, [quran?.image_url]);
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Two curricula, one well-rounded learner"
        intro="Learners follow the full Kenyan Competency-Based Education (CBE) curriculum alongside a structured Islamic education programme aligned with the Islamic Curriculum Development Council (ICDC) framework."
        image={hero.src}
        imageAlt={hero.alt}
        illustrative={hero.illustrative}
      />

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Chip tone="navy">Pillar one · Academics</Chip>
            <h2 className="mt-4 font-heading text-[clamp(1.8rem,3.5vw,2.75rem)] font-semibold leading-[1.1] text-navy">Competency-Based Education (CBE)</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              The prescribed learning areas for each level, from Play Group, PP1 and PP2 through Grade 1 to Grade 8. Learners study in English, Kiswahili and Arabic.
            </p>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2 md:col-span-7">
            {CBE.map((s, i) => (
              <li key={s} className="flex items-center gap-3 rounded-2xl bg-secondary px-4 py-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-navy text-xs font-semibold text-navy-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[0.9375rem] font-medium">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <IslamicStudies photo={quran} />

      <section className="bg-navy">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-5">
              <Eyebrow tone="light">How we teach</Eyebrow>
              <h2 className="mt-2 font-heading text-[clamp(1.8rem,3.5vw,2.75rem)] font-semibold leading-[1.1] text-navy-foreground">
                Knowledge, understanding, competencies and good character
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 md:col-span-7">
              {APPROACH.map(([t, d], i) => (
                <div key={t} className={`rounded-2xl border-t-4 bg-navy-foreground/5 p-5 ${BARS[i]}`}>
                  <h3 className="font-heading text-lg font-semibold text-navy-foreground">{t}</h3>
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