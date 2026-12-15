import { createFileRoute } from "@tanstack/react-router";
import CtaBand from "@/components/site/CtaBand";
import DayStory from "@/components/site/DayStory";
import QuickLinks from "@/components/site/QuickLinks";
import { buildDay } from "@/components/site/dayStops";
import HomeHero from "@/components/site/home/HomeHero";
import LabFilm from "@/components/site/home/LabFilm";
import LifeStrip from "@/components/site/home/LifeStrip";
import ValuesSection from "@/components/site/home/ValuesSection";
import Worlds from "@/components/site/home/Worlds";
import { featured, pickPhotos } from "@/lib/imagery";
import { listPublished } from "@/lib/server-fns";
import { ASSETS } from "@/lib/school";

export const Route = createFileRoute("/_site/")({
  loader: () => listPublished({ data: { kinds: ["photo"] } }),
  head: () => ({
    meta: [
      { title: "ILEYS Academy Integrated School | CBC & Islamic School in South C, Nairobi" },
      { name: "description", content: "ILEYS Academy Integrated School in South C, Nairobi offers the Kenyan CBC curriculum alongside a structured Islamic education programme, from Play Group to Grade 8." },
    ],
  }),
  component: Home,
});

const CAMPUS = { image_url: ASSETS.campus, title: "Our campus in Akiba 2 Estate, South C" };

function Home() {
  const photos = Route.useLoaderData();
  const heroPhoto = featured(photos, "gradKG") ?? CAMPUS;
  const day = buildDay(photos);
  const shown = [heroPhoto.image_url, ...day.stops.map((s) => s.image), day.finale?.image_url];
  const life = pickPhotos(photos, ["election", "vote", "kgCake"], shown);

  return (
    <>
      <HomeHero photo={heroPhoto} />
      <LabFilm />
      <QuickLinks />
      <Worlds />
      <ValuesSection />
      <DayStory day={day} />
      <LifeStrip photos={life} />
      <CtaBand />
    </>
  );
}