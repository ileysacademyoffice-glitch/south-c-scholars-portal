import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import StaffGrid from "@/components/site/StaffGrid";
import LeadershipCards from "@/components/site/LeadershipCards";
import Eyebrow from "@/components/site/Eyebrow";
import Reveal from "@/components/site/Reveal";
import { Image } from "@/components/ui/image";
import { listPublished } from "@/lib/server-fns";
import { ASSETS, SCHOOL } from "@/lib/school";

export const Route = createFileRoute("/_site/about")({
  loader: () => listPublished({ data: { kinds: ["staff"] } }),
  head: () => ({ meta: [{ title: "About Us | ILEYS Academy Integrated School, South C" }, { name: "description", content: "Learn about ILEYS Academy Integrated School in South C, Nairobi: our motto, vision, mission, core values and leadership." }] }),
  component: About,
});

const TRIAD = [
  ["Motto", SCHOOL.motto],
  ["Vision", SCHOOL.vision],
  ["Mission", SCHOOL.mission],
];

function About() {
  const staff = Route.useLoaderData();
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="An integrated school rooted in faith, knowledge and discipline"
        intro={`Established in ${SCHOOL.established}, ${SCHOOL.name} in South C, Nairobi, offers the Kenyan Competency-Based Curriculum together with a structured Islamic education programme.`}
        image={ASSETS.campus}
        imageAlt="ILEYS Academy campus in Akiba 2 Estate, South C"
      />

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {TRIAD.map(([k, v], i) => (
            <Reveal key={k} delay={i * 0.08}>
              <div className="h-full border-t-2 border-accent/70 pt-6">
                <p className="font-heading text-sm text-primary">0{i + 1}</p>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{k}</p>
                <p className="mt-3 font-heading text-2xl leading-snug">{v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-0">
        <Image
          src={ASSETS.corridor}
          alt="Learners at work in an ILEYS Academy classroom"
          className="aspect-[4/3] w-full object-cover md:aspect-[21/9]"
        />
      </section>

      <section className="bg-secondary/70">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Core values</Eyebrow>
              <h2 className="mt-4 font-heading text-[clamp(1.9rem,4vw,3.25rem)] font-medium leading-[1.08]">Eight values, one learner</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              They are the language we use with learners every day, at every level of the school.
            </p>
          </div>
          <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {SCHOOL.values.map((v, i) => (
              <div key={v} className="border-t border-border pt-4">
                <p className="font-heading text-sm text-primary">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-2 font-heading text-2xl">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <Eyebrow>Leadership</Eyebrow>
        <h2 className="mt-4 font-heading text-[clamp(1.9rem,4vw,3.25rem)] font-medium leading-[1.08]">The people who lead the school</h2>
        <LeadershipCards />
        {staff.length > 0 && (
          <>
            <h2 className="mt-20 font-heading text-3xl">Our staff</h2>
            <StaffGrid staff={staff} />
          </>
        )}
      </section>

      <CtaBand />
    </>
  );
}