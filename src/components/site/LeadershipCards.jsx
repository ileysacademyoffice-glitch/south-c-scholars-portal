import Photo from "@/components/site/Photo";
import { LEADERS } from "@/lib/school";

export default function LeadershipCards() {
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2">
      {LEADERS.map((l, i) => (
        <figure key={l.name} className="overflow-hidden rounded-3xl bg-secondary">
          <Photo src={l.photo} alt={`${l.name}, ${l.role}`} className="aspect-[4/5]" imgClass="object-top" />
          <figcaption className="flex items-center justify-between gap-4 p-6">
            <span>
              <span className="block font-heading text-2xl font-semibold leading-tight text-navy">{l.name}</span>
              <span className="mt-1 block text-sm font-medium text-primary">{l.role}</span>
            </span>
            <span className={`h-10 w-1.5 shrink-0 rounded-full ${i % 2 ? "bg-primary" : "bg-accent"}`} />
          </figcaption>
        </figure>
      ))}
    </div>
  );
}