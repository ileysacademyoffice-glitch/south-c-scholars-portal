import { Image } from "@/components/ui/image";

// One clothing sample: the product image, its name and note, and the size on show.
export default function GarmentCard({ garment, age }) {
  const alt = garment.tag ? `${garment.name} (${garment.tag.toLowerCase()})` : garment.name;
  return (
    <figure className="group overflow-hidden rounded-2xl border border-border bg-card">
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <Image src={garment.src} alt={alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
        {garment.tag && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-navy px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-navy-foreground">
            {garment.tag}
          </span>
        )}
      </div>
      <figcaption className="p-3.5">
        <p className="font-heading text-sm font-semibold leading-snug text-navy">{garment.name}</p>
        {garment.note && <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{garment.note}</p>}
        <p className="mt-2.5 inline-flex rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-foreground/70">
          Size: age {age}
        </p>
      </figcaption>
    </figure>
  );
}