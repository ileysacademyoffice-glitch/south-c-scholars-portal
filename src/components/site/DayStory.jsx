import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { Button } from "@/components/ui/button";
import Eyebrow from "@/components/site/Eyebrow";
import Reveal from "@/components/site/Reveal";
import StoryStop from "@/components/site/StoryStop";
import { ASSETS } from "@/lib/school";

const STOPS = [
  {
    time: "6:30 AM",
    title: "The gate opens, and the Qur'an begins",
    text: "Learners arrive as the gate opens. Bags down, scarves straightened, and the first lesson is always the Qur'an: a teacher at the board, Tajweed rules on the wall, every voice following the same ayah. Islamic education here is not an add-on. It starts the day.",
    image: ASSETS.quranClass,
    alt: "An ILEYS Academy teacher leading a Qur'an lesson at the whiteboard",
  },
  {
    time: "9:00 AM",
    title: "Then the CBC takes over",
    text: "By nine the room turns to the Kenyan curriculum: mathematics, English, Kiswahili, science. Desks apart, pencils down, one page at a time. Learners are assessed on what they can do, not only on what they can repeat.",
    image: ASSETS.assessment,
    alt: "Learners sitting an assessment at individual desks in an ILEYS Academy classroom",
  },
  {
    time: "1:00 PM",
    title: "Learning that leaves the compound",
    text: "Some afternoons the classroom travels. On this one, learners stood on the steps of the National Assembly in Nairobi: the country they read about in Social Studies, in front of them, in stone.",
    image: ASSETS.assemblyTrip,
    alt: "ILEYS Academy learners and teachers on the steps of the National Assembly",
  },
  {
    time: "4:00 PM",
    title: "The yellow bus home",
    text: "At four the yellow bus fills with bags and laughter and drops learners across South C. Same faces tomorrow morning, one lesson further along.",
    image: ASSETS.bus,
    alt: "Learners boarding the yellow ILEYS Academy school bus",
  },
];

export default function DayStory() {
  return (
    <section className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="max-w-3xl">
          <Eyebrow tone="light">A day in the life</Eyebrow>
          <h2 className="mt-5 font-heading text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.05]">
            From the first Qur'an lesson to the last bus home
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-navy-foreground/75">
            One ordinary school day at ILEYS Academy, told in four stops.
          </p>
        </div>

        <div className="mt-14 space-y-16 md:space-y-20">
          {STOPS.map((stop, i) => (
            <StoryStop key={stop.title} stop={stop} index={i} />
          ))}
        </div>

        <Reveal>
          <div className="mt-16 grid items-center gap-8 rounded border border-navy-foreground/20 bg-navy-foreground/10 p-6 md:mt-20 md:grid-cols-12 md:p-10">
            <div className="md:col-span-7">
              <div className="rounded bg-background p-4">
                <Image
                  src={ASSETS.graduation}
                  alt="ILEYS Academy learners in graduation gowns and caps"
                  fittingType="fit"
                  className="aspect-[4/3] w-full object-contain"
                />
              </div>
            </div>
            <div className="md:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">And one day</p>
              <h3 className="mt-4 font-heading text-[clamp(1.6rem,3vw,2.25rem)] font-medium leading-snug">
                Gowns, caps and the whole school on its feet
              </h3>
              <p className="mt-3 leading-relaxed text-navy-foreground/75">
                Graduation day is the reason for the ordinary Tuesday. The learner who started the morning with the Qur'an leaves ready for secondary school.
              </p>
              <Button asChild variant="link" className="mt-2 px-0 text-accent hover:text-accent">
                <Link to="/campus-life">
                  See more of school life <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}