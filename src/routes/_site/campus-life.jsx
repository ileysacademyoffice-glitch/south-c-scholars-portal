import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import PhotoGallery from "@/components/site/PhotoGallery";
import Eyebrow from "@/components/site/Eyebrow";
import CampusFacilities from "@/components/site/campus/CampusFacilities";
import CampusLeadership from "@/components/site/campus/CampusLeadership";
import CampusSports from "@/components/site/campus/CampusSports";
import { ILLUSTRATIVE, featured, realOr } from "@/lib/imagery";
import { listPublished } from "@/lib/server-fns";

export const Route = createFileRoute("/_site/campus-life")({
  loader: () => listPublished({ data: { kinds: ["photo"] } }),
  head: () => ({ meta: [{ title: "Campus Life, Facilities & Sports | ILEYS Academy, South C" }, { name: "description", content: "Facilities, sports, clubs and student leadership at ILEYS Academy Integrated School in South C, Nairobi." }] }),
  component: CampusLife,
});

function CampusLife() {
  const photos = Route.useLoaderData();
  const election = featured(photos, "election") ?? featured(photos, "vote");
  const hero = realOr(photos, ["campus-hero", "trip", "gradKG", "gradRed"], { src: ILLUSTRATIVE.football, alt: "Illustration of pupils playing football" });

  return (
    <>
      <PageHero
        eyebrow="Campus Life"
        tone="red"
        title="Learning, growing and leading together"
        intro="Facilities, sports, leadership and the everyday life of the school."
        image={hero.src}
        imageAlt={hero.alt}
        illustrative={hero.illustrative}
      />

      <CampusFacilities photos={photos} />
      <CampusSports photos={photos} />
      <CampusLeadership photo={election} />

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <Eyebrow>Gallery</Eyebrow>
          <h2 className="mt-2 font-heading text-[clamp(1.9rem,4vw,3.25rem)] font-semibold leading-[1.08] text-navy">Life at ILEYS</h2>
          <PhotoGallery photos={photos} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}