import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";

export default function StoryStop({ stop, index }) {
  const flip = index % 2 === 1;

  return (
    <Reveal delay={index * 0.05}>
      <div className="grid items-center gap-6 md:grid-cols-12 md:gap-10">
        <div className={`relative md:col-span-7 ${flip ? "md:order-2" : ""}`}>
          <Photo src={stop.image} alt={stop.alt} illustrative={stop.illustrative} className="aspect-[4/3] rounded-3xl" />
          <span className="absolute left-4 top-4 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-foreground shadow-sm">
            {stop.time}
          </span>
        </div>

        <div className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
          <p className="font-display text-5xl italic leading-none text-accent">0{index + 1}</p>
          <h3 className="mt-4 font-heading text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-snug text-navy-foreground">
            {stop.title}
          </h3>
          <p className="mt-3 leading-relaxed text-navy-foreground/75">{stop.text}</p>
        </div>
      </div>
    </Reveal>
  );
}