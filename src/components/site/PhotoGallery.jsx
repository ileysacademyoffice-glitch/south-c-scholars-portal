import { Image } from "@/components/ui/image";
import { ASSETS } from "@/lib/school";

const FIXED = [
  { id: "campus", title: "Our campus in Akiba 2 Estate, South C", image_url: ASSETS.campus },
  { id: "bus", title: "School transport (charged separately)", image_url: ASSETS.bus },
  { id: "corridor", title: "Learners at work during assessments", image_url: ASSETS.corridor },
];

export default function PhotoGallery({ photos }) {
  return (
    <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
      {[...FIXED, ...photos].map((p) => (
        <figure key={p.id} className="overflow-hidden rounded-2xl bg-muted">
          <Image src={p.image_url} alt={p.title} className="aspect-square w-full" />
          <figcaption className="p-3 text-sm text-muted-foreground">{p.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}