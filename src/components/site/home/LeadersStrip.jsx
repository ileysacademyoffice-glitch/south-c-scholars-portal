import { Link } from "@tanstack/react-router";
import Photo from "@/components/site/Photo";
import { LEADERS } from "@/lib/school";

export default function LeadersStrip() {
  return (
    <div className="mt-14 flex flex-wrap items-center gap-6 rounded-3xl bg-secondary p-6 md:p-8">
      <div className="mr-auto">
        <p className="font-heading text-xl font-semibold text-navy">Led by</p>
        <Link to="/about" className="inline-block py-1.5 text-sm text-primary underline-offset-4 hover:underline">About the school</Link>
      </div>
      {LEADERS.map((l) => (
        <div key={l.name} className="flex items-center gap-3">
          <Photo src={l.photo} alt={`${l.name}, ${l.role}`} className="h-14 w-14 shrink-0 rounded-full" imgClass="object-top" />
          <div>
            <p className="font-medium text-navy">{l.name}</p>
            <p className="text-sm text-muted-foreground">{l.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
}