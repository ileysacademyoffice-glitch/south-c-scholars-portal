import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import PhotoGallery from "@/components/site/PhotoGallery";
import { listPublished } from "@/lib/server-fns";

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
      <PageHero eyebrow="Campus Life" title="Learning, growing and leading together" />
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl">Facilities</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map(([t, d]) => <div key={t} className="rounded-2xl border border-border bg-card p-6"><h3 className="text-lg">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>)}
        </div>
      </section>
      <section className="bg-secondary/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
          <div>
            <h2 className="text-3xl">Sports & recreation</h2>
            <ul className="mt-6 space-y-3">
              <li><b>Football</b> and other physical games</li>
              <li><b>Swimming</b> <span className="ml-2 rounded-full bg-accent/15 px-2.5 py-0.5 text-xs">Off-campus activity</span></li>
              <li><b>Skating</b> <span className="ml-2 rounded-full bg-accent/15 px-2.5 py-0.5 text-xs">Off-campus activity</span></li>
            </ul>
          </div>
          <div>
            <h2 className="text-3xl">Student leadership</h2>
            <p className="mt-4 text-muted-foreground">Learners build confidence, communication and responsibility through:</p>
            <div className="mt-5 flex flex-wrap gap-2">{LEADERS.map((l) => <span key={l} className="rounded-full bg-background px-4 py-2 text-sm">{l}</span>)}</div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl">Gallery</h2>
        <PhotoGallery photos={photos} />
      </section>
      <CtaBand />
    </>
  );
}