import { Image } from "@/components/ui/image";

export default function PhotoGallery({ photos }) {
  if (!photos.length) return <p className="mt-6 text-muted-foreground">Authentic photographs of our school will appear here once approved.</p>;
  return (
    <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
      {photos.map((p) => (
        <figure key={p.id} className="overflow-hidden rounded-2xl bg-muted">
          <Image src={p.image_url} alt={p.title} className="aspect-square w-full" />
          <figcaption className="p-3 text-sm text-muted-foreground">{p.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}