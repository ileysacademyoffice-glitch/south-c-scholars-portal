import { Image } from "@/components/ui/image";

export default function StaffGrid({ staff }) {
  if (!staff.length) return <p className="mt-6 text-muted-foreground">Staff profiles will be shared here once approved by each staff member.</p>;
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {staff.map((s) => (
        <div key={s.id} className="overflow-hidden rounded-2xl border border-border bg-card">
          {s.image_url && <Image src={s.image_url} alt={s.title} className="aspect-[4/3] w-full" />}
          <div className="p-6">
            <p className="font-heading text-xl">{s.title}</p>
            {s.subtitle && <p className="text-sm text-accent">{s.subtitle}</p>}
            {s.body && <p className="mt-3 text-sm text-muted-foreground">{s.body}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}