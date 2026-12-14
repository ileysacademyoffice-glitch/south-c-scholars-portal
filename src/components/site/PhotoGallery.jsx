import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { ASSETS } from "@/lib/school";

const FIXED = [
  { id: "campus", title: "Our campus in Akiba 2 Estate, South C", image_url: ASSETS.campus },
  { id: "corridor", title: "Learners at work during assessments", image_url: ASSETS.corridor },
  { id: "bus", title: "School transport (charged separately)", image_url: ASSETS.bus },
];

export default function PhotoGallery({ photos }) {
  const [active, setActive] = useState(null);
  const all = [...FIXED, ...photos.map((p) => ({ id: p.id, title: p.title, image_url: p.image_url }))].filter((p) => p.image_url);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setActive(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
        {all.map((p) => (
          <button key={p.id ?? p.image_url} type="button" onClick={() => setActive(p)} className="group block text-left">
            <Image
              src={p.image_url}
              alt={p.title}
              className="aspect-square w-full rounded object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <p className="mt-2.5 text-sm text-muted-foreground">{p.title}</p>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy/95 p-5"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close photo"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-navy-foreground/30 text-navy-foreground"
          >
            <X className="h-5 w-5" />
          </button>
          <Image src={active.image_url} alt={active.title} className="max-h-[80vh] w-auto max-w-full rounded object-contain" />
          <p className="mt-4 text-center text-sm text-navy-foreground/80">{active.title}</p>
        </div>
      )}
    </>
  );
}