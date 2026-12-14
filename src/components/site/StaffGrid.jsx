import { Image } from "@/components/ui/image";

export default function StaffGrid({ staff }) {
  if (!staff.length) return <p className="mt-6 text-muted-foreground">Staff profiles will be shared here once approved by each staff member.</p>;
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {staff.map((s) => (
        <figure key={s.id} className="overflow-hidden rounded border border-border bg-card">
          {s.image_url && <Image src={s.image_url} alt={s.title} className="aspect-[4/5] w-full object-cover" />}
          <figcaption className="p-5">
            <p className="font-heading text-xl leading-tight">{s.title}</p>
            {s.subtitle && <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">{s.subtitle}</p>}
            {s.body && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}