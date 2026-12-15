const LAB_FILM =
  "https://media.base44.com/videos/public/6b1f9ca238d4f4f060edd905/edb27524dbe20d1c74c563759e03c11e_Computer_Lab_Hero.mp4";

// Full-bleed cinematic band: a silent, looping walk through the computer laboratory.
export default function LabFilm() {
  return (
    <section aria-label="Computer laboratory film" className="relative w-full overflow-hidden bg-navy">
      <video
        src={LAB_FILM}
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