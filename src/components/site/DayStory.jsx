import DayFinale from "@/components/site/DayFinale";
import Eyebrow from "@/components/site/Eyebrow";
import StoryStop from "@/components/site/StoryStop";

export default function DayStory({ day }) {
  return (
    <section className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="max-w-3xl">
          <Eyebrow tone="light">A day in the life</Eyebrow>
          <h2 className="mt-2 font-heading text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.05]">
            From the first Qur'an lesson to the last bus home
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-navy-foreground/75">
            One ordinary school day at ILEYS Academy, from the gate opening to the ride home.
          </p>
        </div>

        <div className="mt-14 space-y-16 md:space-y-20">
          {day.stops.map((stop, i) => (
            <StoryStop key={stop.title} stop={stop} index={i} />
          ))}
        </div>

        <DayFinale photo={day.finale} />
      </div>
    </section>
  );
}