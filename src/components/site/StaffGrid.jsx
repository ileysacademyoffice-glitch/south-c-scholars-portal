import Photo from "@/components/site/Photo";

export default function StaffGrid({ staff }) {
  if (!staff.length) return <p className="mt-6 text-muted-foreground">Staff profiles will be shared here once approved by each staff member.</p>;
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {staff.map((s) => (
        <figure key={s.id} className="overflow-hidden rounded-3xl bg-secondary">
          {s.image_url && <Photo src={s.image_url} alt={s.alt_text || s.title} className="aspect-[4/5]" imgClass="object-top" />}
          <figcaption className="p-5">
            <p className="font-heading text-xl font-semibold leading-tight text-navy">{s.title}</p>
            {s.subtitle && <p className="mt-1 text-sm font-medium text-primary">{s.subtitle}</p>}
            {s.body && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}