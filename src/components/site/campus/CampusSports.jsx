import Chip from "@/components/site/Chip";
import Eyebrow from "@/components/site/Eyebrow";
import Photo from "@/components/site/Photo";
import { ILLUSTRATIVE, realOr } from "@/lib/imagery";

const SPORTS = [["Football", "and other physical games", false], ["Swimming", "off-campus activity", true], ["Skating", "off-campus activity", true]];

export default function CampusSports({ photos = [] }) {
  const swim = realOr(photos, ["swimming"], { src: ILLUSTRATIVE.swim, alt: "Illustration of children swimming in lanes" });
  const skate = realOr(photos, ["skating"], { src: ILLUSTRATIVE.skate, alt: "Illustration of a girl roller skating" });
  return (
    <section className="bg-secondary">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-12 md:gap-8 md:px-8 md:py-24">
        <div className="md:col-span-5">
          <Eyebrow>Sports & recreation</Eyebrow>
          <h2 className="mt-2 font-heading text-[clamp(1.8rem,3.5vw,2.75rem)] font-semibold leading-[1.08] text-navy">Play is part of the timetable</h2>
          <ul className="mt-8">
            {SPORTS.map(([t, d, off]) => (
              <li key={t} className="flex flex-wrap items-center gap-3 border-b border-border py-4 last:border-0">
                <span className="font-heading text-lg font-semibold text-navy">{t}</span>
                <span className="text-sm text-muted-foreground">{d}</span>
                {off && <Chip tone="red">Off campus</Chip>}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-3 md:col-span-7">
          <Photo src={swim.src} alt={swim.alt} illustrative={swim.illustrative} className="aspect-[3/4] rounded-3xl" />
          <Photo src={skate.src} alt={skate.alt} illustrative={skate.illustrative} className="mt-10 aspect-[3/4] rounded-3xl" />
        </div>
      </div>
    </section>
  );
}