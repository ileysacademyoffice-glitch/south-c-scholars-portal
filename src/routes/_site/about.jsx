import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import StaffGrid from "@/components/site/StaffGrid";
import LeadershipCards from "@/components/site/LeadershipCards";
import Eyebrow from "@/components/site/Eyebrow";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import { ILLUSTRATIVE, realOrAny } from "@/lib/imagery";
import { listPublished } from "@/lib/server-fns";
import { ASSETS, SCHOOL } from "@/lib/school";

export const Route = createFileRoute("/_site/about")({
  loader: () => listPublished({ data: { kinds: ["staff", "photo"] } }),
  head: () => ({ meta: [{ title: "About Us | ILEYS Academy Integrated School, South C" }, { name: "description", content: "Learn about ILEYS Academy Integrated School in South C, Nairobi: our motto, vision, mission, core values and leadership." }] }),
  component: About,
});

const TRIAD = [
  ["Motto", SCHOOL.motto],
  ["Vision", SCHOOL.vision],
  ["Mission", SCHOOL.mission],
];
const NUM = ["bg-navy text-navy-foreground", "bg-accent text-accent-foreground", "bg-primary text-primary-foreground"];
const DOTS = ["bg-navy", "bg-primary", "bg-accent"];
const H2 = "mt-2 font-heading text-[clamp(1.9rem,4vw,3.25rem)] font-semibold leading-[1.08] text-navy";

function About() {
  const items = Route.useLoaderData();
  const staff = items.filter((i) => i.kind === "staff");
  const band = realOrAny(items.filter((i) => i.kind === "photo"), ["about-band"], { src: ILLUSTRATIVE.library, alt: "Illustration of pupils reading in a sunlit library" });
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="An integrated school rooted in faith, knowledge and discipline"
        intro={`Established in ${SCHOOL.established}, ${SCHOOL.name} in South C, Nairobi, offers the Kenyan Competency-Based Education (CBE) curriculum together with a structured Islamic education programme.`}
        image={ASSETS.campus}
        imageAlt="ILEYS Academy campus in Akiba 2 Estate, South C"
      />

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <div className="grid gap-4 md:grid-cols-3">
          {TRIAD.map(([k, v], i) => (
            <Reveal key={k} delay={i * 0.08} className="h-full">
              <div className="h-full rounded-3xl bg-secondary p-7">
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl font-heading text-sm font-semibold ${NUM[i]}`}>0{i + 1}</span>
                <p className="mt-6 text-sm font-semibold text-primary">{k}</p>
                <p className="mt-2 font-heading text-2xl font-semibold leading-snug text-navy">{v}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Photo
          src={band.src}
          alt={band.alt}
          illustrative={band.illustrative}
          className="mt-12 aspect-[4/3] rounded-[2rem] md:aspect-[21/9]"
        />
      </section>

      <section className="bg-secondary">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Core values</Eyebrow>
              <h2 className={H2}>Eight values, one learner</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              They are the language we use with learners every day, at every level of the school.
            </p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SCHOOL.values.map((v, i) => (
              <div key={v} className="flex items-center gap-3 rounded-2xl bg-background p-5">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${DOTS[i % 3]}`} />
                <span className="font-heading text-xl font-semibold text-navy">{v}</span>
                <span className="ml-auto text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <Eyebrow>Leadership</Eyebrow>
        <h2 className={H2}>The people who lead the school</h2>
        <LeadershipCards />
        {staff.length > 0 && (
          <>
            <h2 className="mt-20 font-heading text-3xl font-semibold text-navy">Our staff</h2>
            <StaffGrid staff={staff} />
          </>
        )}
      </section>

      <CtaBand />
    </>
  );
}