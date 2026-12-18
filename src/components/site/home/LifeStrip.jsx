import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import Photo from "@/components/site/Photo";
import LeadersStrip from "@/components/site/home/LeadersStrip";

const DOTS = ["bg-navy", "bg-primary", "bg-accent", "bg-primary"];

export default function LifeStrip({ photos, swim }) {
  const items = [
    ...photos.map((p) => ({ src: p.image_url, title: p.title, alt: p.alt_text || p.title })),
    { src: swim.src, title: "Swimming, off campus", alt: swim.alt, illustrative: swim.illustrative },
  ];

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="font-heading text-[clamp(2.2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] text-navy">
            Life at <span className="font-display font-normal italic text-primary">ILEYS</span>
          </h2>
          <Link to="/campus-life" className="inline-flex items-center gap-2 py-2 font-medium text-primary underline-offset-4 hover:underline">
            Campus life and gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {items.map((p, i) => (
            <figure key={p.src}>
              <Photo src={p.src} alt={p.alt ?? p.title} illustrative={p.illustrative} className="aspect-[4/3] rounded-2xl" />
              <figcaption className="mt-3 flex items-center gap-2 text-sm font-medium">
                <span className={`h-2 w-2 shrink-0 rounded-full ${DOTS[i % 4]}`} />
                {p.title}
              </figcaption>
            </figure>
          ))}
        </div>
        <LeadersStrip />
      </div>
    </section>
  );
}