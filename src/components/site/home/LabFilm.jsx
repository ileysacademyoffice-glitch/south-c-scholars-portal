import { ASSETS, MEDIA_CONSENT } from "@/lib/school";

// Full-bleed cinematic band: a silent, looping walk through the computer laboratory.
export default function LabFilm() {
  // Shows identifiable Grade 7 and 8 pupils: hidden until written consent is on file (see MEDIA_CONSENT).
  if (!MEDIA_CONSENT.labFilm) return null;
  return (
    <section aria-label="Computer laboratory film" className="relative w-full overflow-hidden bg-navy">
      <video
        src={ASSETS.labFilm}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="A camera walks through the ILEYS Academy computer laboratory while Grade 7 and Grade 8 pupils work at their computers"
        className="aspect-[4/3] max-h-[520px] w-full object-cover sm:aspect-[16/9] md:max-h-[620px]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <div className="site-container pb-6 md:pb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-foreground/70">
            Inside the school
          </p>
          <p className="mt-1 font-heading text-xl font-semibold text-navy-foreground md:text-2xl">
            The computer laboratory
          </p>
          <p className="mt-1 max-w-md text-sm text-navy-foreground/75">
            Grade 7 and Grade 8 pupils at work: research, documents, code and quiet collaboration.
          </p>
        </div>
      </div>
    </section>
  );
}