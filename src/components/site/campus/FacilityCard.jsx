import Photo from "@/components/site/Photo";

// One facility tile: plain text, or a photo with the text laid over a navy fade.
export default function FacilityCard({ icon: Icon, title, text, photo, alt, illustrative = false, iconClass }) {
  const badge = (
    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${iconClass}`}>
      <Icon className="h-5 w-5" />
    </span>
  );

  if (!photo) {
    return (
      <div className="flex flex-col rounded-3xl bg-secondary p-6">
        {badge}
        <div className="mt-auto pt-5">
          <h3 className="font-heading text-lg font-semibold text-navy">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
        </div>
      </div>
    );
  }

  return (
    <figure className="relative min-h-[300px] overflow-hidden rounded-3xl">
      <Photo src={photo} alt={alt} illustrative={illustrative} fill />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/75 to-transparent p-6 pt-16">
        <div className="flex items-center gap-3">
          {badge}
          <h3 className="font-heading text-lg font-semibold text-navy-foreground">{title}</h3>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-navy-foreground/80">{text}</p>
      </figcaption>
    </figure>
  );
}