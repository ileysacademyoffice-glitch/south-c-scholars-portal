import { X } from "lucide-react";
import { Image } from "@/components/ui/image";
import SectionHead from "@/components/site/SectionHead";
import { GARMENTS } from "@/lib/uniform";

const PARTS = [
  ["Upper curved wording", "ILEYS ACADEMY"],
  ["Middle", "The original school logo in solid white"],
  ["Lower curved wording", "Excellence through Islam and Discipline"],
];

// The tracksuit jacket's back print, set out as the official branding reference.
export default function BrandingFeature() {
  return (
    <section className="bg-navy py-20 md:py-28">
      <div className="site-container grid items-center gap-12 lg:grid-cols-2">
        <figure className="relative overflow-hidden rounded-[2rem] bg-secondary">
          <Image
            src={GARMENTS.jacketBack.src}
            alt="Back of the midnight-blue tracksuit jacket with the ILEYS ACADEMY branding in white"
            className="aspect-[4/5] w-full object-cover"
          />
          <figcaption className="absolute left-4 top-4 rounded-full bg-navy px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy-foreground">
            Back view · Illustrative
          </figcaption>
        </figure>
        <div>
          <SectionHead
            tone="light"
            eyebrow="Official branding"
            title="The back of the tracksuit jacket"
            intro="Printed in white on midnight blue, using the genuine ILEYS Academy logo. The same white logo sits on the left chest."
          />
          <dl className="mt-8 space-y-3">
            {PARTS.map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-navy-foreground/10 px-5 py-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{label}</dt>
                <dd className="mt-1 font-heading text-lg font-medium text-navy-foreground">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 flex items-start gap-3 text-sm leading-relaxed text-navy-foreground/80">
            <X className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            No circular outlines, double rings or borders around the branding.
          </p>
        </div>
      </div>
    </section>
  );
}