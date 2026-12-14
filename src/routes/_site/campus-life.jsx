import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import PhotoGallery from "@/components/site/PhotoGallery";
import Eyebrow from "@/components/site/Eyebrow";
import { Image } from "@/components/ui/image";
import { listPublished } from "@/lib/server-fns";
import { ASSETS } from "@/lib/school";

export const Route = createFileRoute("/_site/campus-life")({
  loader: () => listPublished({ data: { kinds: ["photo"] } }),
  head: () => ({ meta: [{ title: "Campus Life, Facilities & Sports | ILEYS Academy, South C" }, { name: "description", content: "Facilities, sports, clubs and student leadership at ILEYS Academy Integrated School in South C, Nairobi." }] }),
  component: CampusLife,
});

const FACILITIES = [
  ["Classrooms", "Learning spaces supported by teaching and learning materials."],
  ["ICT Laboratory", "Computer and information technology learning."],
  ["Science Laboratory", "A dedicated space for practical science and experiments."],
  ["Library & Reading Resources", "Supporting reading, independent learning and research."],
  ["Playground & Sports", "Space for physical education, sports and recreation."],
];
const LEADERS = ["School President", "Student Senators", "Class Captains", "Class Secretaries", "Islamic Department Representatives"];

function CampusLife() {
  const photos = Route.useLoaderData();
  return (
    <>
      <PageHero
        eyebrow="Campus Life"
        title="Learning, growing and leading together"
        intro="Facilities, sports, leadership and the everyday life of the school."
        image={ASSETS.campus}
        imageAlt="ILEYS Academy campus in Akiba 2 Estate, South C"
      />

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <Eyebrow>Facilities</Eyebrow>
        <h2 className="mt-4 font-heading text-[clamp(1.9rem,4vw,3.25rem)] font-medium leading-[1.08]">Where learning happens</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-6">
          <div className="rounded border border-border bg-card p-7 md:col-span-3">
            <p className="font-heading text-sm text-primary">01</p>
            <h3 className="mt-3 font-heading text-xl">{FACILITIES[0][0]}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{FACILITIES[0][1]}</p>
          </div>
          <Image
            src={ASSETS.bus}
            alt="ILEYS Academy school bus"
            className="aspect-[4/3] w-full rounded object-cover md:col-span-3"
          />
          {FACILITIES.slice(1).map(([t, d], i) => (
            <div key={t} className="rounded border border-border bg-card p-6 md:col-span-3">
              <p className="font-heading text-sm text-primary">0{i + 2}</p>
              <h3 className="mt-3 font-heading text-lg leading-snug">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/70">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:gap-8 md:px-8 md:py-24">
          <div>
            <Eyebrow>Sports & recreation</Eyebrow>
            <h2 className="mt-4 font-heading text-[clamp(1.7rem,3vw,2.5rem)] font-medium leading-[1.1]">Play is part of the timetable</h2>
            <ul className="mt-8 space-y-0">
              {[["Football", "and other physical games", false], ["Swimming", "off-campus activity", true], ["Skating", "off-campus activity", true]].map(([t, d, tag]) => (
                <li key={t} className="flex flex-wrap items-center gap-3 border-b border-border py-4 last:border-0">
                  <span className="font-heading text-lg">{t}</span>
                  <span className="text-sm text-muted-foreground">{d}</span>
                  {tag && <span className="rounded-full border border-accent/50 px-2.5 py-0.5 text-[10.5px] uppercase tracking-[0.14em] text-primary">Off-campus</span>}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>Student leadership</Eyebrow>
            <h2 className="mt-4 font-heading text-[clamp(1.7rem,3vw,2.5rem)] font-medium leading-[1.1]">Learners who lead learners</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Learners build confidence, communication and responsibility through elected roles across the school.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {LEADERS.map((l) => (
                <li key={l} className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium">{l}</li>
              ))}
            </ul>
            <Image
              src={ASSETS.corridor}
              alt="Learners at work in an ILEYS Academy classroom"
              className="mt-8 aspect-[3/2] w-full rounded object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <Eyebrow>Gallery</Eyebrow>
        <h2 className="mt-4 font-heading text-[clamp(1.9rem,4vw,3.25rem)] font-medium leading-[1.08]">Life at ILEYS</h2>
        <PhotoGallery photos={photos} />
      </section>

      <CtaBand />
    </>
  );
}