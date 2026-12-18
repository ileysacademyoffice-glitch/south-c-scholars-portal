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
import { ILLUSTRATIVE, anyOr, featured, pickPhotos, realOr } from "@/lib/imagery";
import { listPublished } from "@/lib/server-fns";
import { ASSETS } from "@/lib/school";

export const Route = createFileRoute("/_site/")({
  loader: () => listPublished({ data: { kinds: ["photo"] } }),
  head: () => ({
    meta: [
      { title: "ILEYS Academy | CBE & Islamic School in South C, Nairobi" },
      { name: "description", content: "ILEYS Academy Integrated School in South C, Nairobi: Excellence through Islam and Discipline. The Kenyan CBE curriculum with structured Islamic education, Play Group to Grade 8." },
    ],
  }),
  component: Home,
});

const CAMPUS = { src: ASSETS.campus, alt: "Our campus in Akiba 2 Estate, South C", illustrative: false };
const CLASSROOM = { src: ILLUSTRATIVE.classroom, alt: "Illustration of pupils learning together with their teacher" };

function Home() {
  const photos = Route.useLoaderData();
  // Real photos first; the labelled illustration appears only when no real photo is published.
  const heroPhoto = realOr(photos, ["home-hero", "gradKG", "gradRed"], CAMPUS);
  const chosenSecond = featured(photos, "home-second");
  const secondPhoto = chosenSecond
    ? { src: chosenSecond.image_url, alt: chosenSecond.alt_text || chosenSecond.title, illustrative: false }
    : heroPhoto.src === CAMPUS.src ? anyOr(photos, CLASSROOM, [heroPhoto.src]) : CAMPUS;
  const day = buildDay(photos);
  const swim = realOr(photos, ["swimming"], { src: ILLUSTRATIVE.swim, alt: "Illustration of children swimming in lanes" });
  const shown = [heroPhoto.src, secondPhoto.src, swim.src, ...day.stops.map((s) => s.image), day.finale?.image_url];
  const life = pickPhotos(photos, ["election", "vote", "kgCake"], shown);
  const worlds = {
    academics: realOr(photos, ["world-academics"], CAMPUS),
    islamic: realOr(photos, ["quran-class", "quranClass"], { src: ILLUSTRATIVE.quran, alt: "Illustration of a Qur'an on a carved wooden stand" }),
    life: realOr(photos, ["student-life", "election", "vote", "trip", "kgCake"], { src: ILLUSTRATIVE.skate, alt: "Illustration of a girl roller skating" }),
  };

  return (
    <>
      <HomeHero photo={heroPhoto} secondPhoto={secondPhoto} />
      <LabFilm />
      <QuickLinks />
      <Worlds images={worlds} />
      <ValuesSection />
      <DayStory day={day} />
      <LifeStrip photos={life} swim={swim} />
      <CtaBand />
    </>
  );
}