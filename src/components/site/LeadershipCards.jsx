import { Image } from "@/components/ui/image";
import { LEADERS } from "@/lib/school";

export default function LeadershipCards() {
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2">
      {LEADERS.map((l) => (
        <figure key={l.name} className="overflow-hidden rounded border border-border bg-card">
          <Image src={l.photo} alt={`${l.name}, ${l.role}`} className="aspect-[4/5] w-full object-cover" focalPointY={0.25} />
          <figcaption className="p-6">
            <p className="font-heading text-[1.75rem] leading-tight">{l.name}</p>
            <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">{l.role}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}