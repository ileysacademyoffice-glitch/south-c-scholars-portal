import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import StaffGrid from "@/components/site/StaffGrid";
import { listPublished } from "@/lib/server-fns";
import { SCHOOL } from "@/lib/school";

export const Route = createFileRoute("/_site/about")({
  loader: () => listPublished({ data: { kinds: ["staff"] } }),
  head: () => ({ meta: [{ title: "About Us | ILEYS Academy Integrated School, South C" }, { name: "description", content: "Learn about ILEYS Academy Integrated School in South C, Nairobi: our motto, vision, mission, core values and leadership." }] }),
  component: About,
});

function About() {
  const staff = Route.useLoaderData();
  return (
    <>
      <PageHero eyebrow="About Us" title="An integrated school rooted in faith, knowledge and discipline" intro={`${SCHOOL.name} is a school in South C, Nairobi, offering the Kenyan Competency-Based Curriculum together with a structured Islamic education programme.`} />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-20 md:grid-cols-3">
        {[["Motto", SCHOOL.motto], ["Vision", SCHOOL.vision], ["Mission", SCHOOL.mission]].map(([k, v]) => (
          <div key={k} className="rounded-2xl border border-border bg-card p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">{k}</p>
            <p className="mt-4 font-heading text-2xl leading-snug">{v}</p>
          </div>
        ))}
      </section>
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-3xl">Core values</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {SCHOOL.values.map((v) => <div key={v} className="rounded-xl bg-background p-5 text-center font-heading text-lg">{v}</div>)}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl">Leadership & staff</h2>
        <StaffGrid staff={staff} />
      </section>
      <CtaBand />
    </>
  );
}