import Eyebrow from "@/components/site/Eyebrow";
import { Image } from "@/components/ui/image";

export default function PageHero({ eyebrow, title, intro, image, imageAlt = "", compact = false, children }) {
  if (image) {
    return (
      <section className="relative isolate overflow-hidden">
        <Image src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/25" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="max-w-3xl">
            {eyebrow && <Eyebrow tone="light">{eyebrow}</Eyebrow>}
            <h1 className="mt-5 font-heading text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.05] text-navy-foreground">{title}</h1>
            {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-foreground/80">{intro}</p>}
            {children}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="border-b border-border bg-secondary/70">
      <div className={`mx-auto max-w-6xl px-5 md:px-8 ${compact ? "py-12 md:py-16" : "py-16 md:py-24"}`}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="mt-4 max-w-3xl font-heading text-[clamp(2.1rem,4.5vw,3.6rem)] font-medium leading-[1.06]">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
        {children}
      </div>
    </section>
  );
}