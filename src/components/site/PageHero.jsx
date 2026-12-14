import Chip from "@/components/site/Chip";
import Photo from "@/components/site/Photo";
import { TONES } from "@/lib/tones";

const HEADING = "mt-5 font-heading text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold leading-[1.05] text-navy";

export default function PageHero({ eyebrow, title, intro, image, imageAlt = "", illustrative = false, tone = "navy", compact = false, children }) {
  if (image) {
    return (
      <section className="bg-background py-12 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-12 md:px-8">
          <div className="md:col-span-5">
            {eyebrow && <Chip tone={tone}>{eyebrow}</Chip>}
            <h1 className={HEADING}>{title}</h1>
            {intro && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{intro}</p>}
            {children}
          </div>
          <div className="relative md:col-span-7">
            <div className={`absolute -bottom-3 -right-3 h-full w-full rounded-[2rem] ${TONES[tone].block}`} />
            <Photo src={image} alt={imageAlt} illustrative={illustrative} className="aspect-[16/10] rounded-[2rem]" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="border-b border-border bg-secondary">
      <div className={`mx-auto max-w-6xl px-5 md:px-8 ${compact ? "py-12 md:py-16" : "py-16 md:py-24"}`}>
        {eyebrow && <Chip tone={tone}>{eyebrow}</Chip>}
        <h1 className={`max-w-3xl ${HEADING}`}>{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
        {children}
      </div>
    </section>
  );
}