import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";

export default function DayFinale({ photo }) {
  return (
    <Reveal>
      <div className="mt-16 grid items-center gap-8 rounded-[2rem] border border-navy-foreground/15 bg-navy-foreground/5 p-6 md:mt-20 md:grid-cols-12 md:p-10">
        {photo && <Photo src={photo.image_url} alt={photo.alt_text || photo.title} className="aspect-[4/3] rounded-3xl md:col-span-7" />}
        <div className={photo ? "md:col-span-5" : "md:col-span-12"}>
          <p className="font-display text-2xl italic text-accent">And one day</p>
          <h3 className="mt-2 font-heading text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-snug">
            Gowns, caps and the whole school on its feet
          </h3>
          <p className="mt-3 leading-relaxed text-navy-foreground/75">
            Graduation day is the reason for the ordinary Tuesday. The learner who started the morning with the Qur'an leaves ready for secondary school.
          </p>
          <Link to="/campus-life" className="mt-3 inline-flex items-center gap-2 py-2 font-medium text-accent underline-offset-4 hover:underline">
            See more of school life <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}