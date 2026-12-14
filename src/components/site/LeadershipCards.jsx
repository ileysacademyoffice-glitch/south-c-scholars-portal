import { Image } from "@/components/ui/image";
import { LEADERS } from "@/lib/school";

export default function LeadershipCards() {
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2">
      {LEADERS.map((l) => (
        <div key={l.name} className="overflow-hidden rounded-2xl border border-border bg-card">
          <Image src={l.photo} alt={`${l.name}, ${l.role}`} className="aspect-[4/3] w-full" focalPointY={0.25} />
          <div className="p-6">
            <p className="font-heading text-xl">{l.name}</p>
            <p className="text-sm text-primary">{l.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
}