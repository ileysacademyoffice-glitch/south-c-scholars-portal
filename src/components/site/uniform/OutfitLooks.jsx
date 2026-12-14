import { Image } from "@/components/ui/image";
import { GARMENTS } from "@/lib/uniform";

function Tile({ garment, className }) {
  return (
    <div className={`relative overflow-hidden rounded-xl bg-background ${className}`}>
      <Image src={garment.src} alt={garment.name} className="absolute inset-0 h-full w-full object-cover" />
    </div>
  );
}

// Coordinated outfit samples: one look's garments laid out together on a single board.
export default function OutfitLooks({ looks }) {
  return (
    <div>
      <h4 className="font-heading text-lg font-semibold text-navy">Coordinated outfits</h4>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {looks.map((look) => {
          const [top, bottom, socks, shoes] = look.items.map((key) => GARMENTS[key]);
          return (
            <figure key={look.title} className="rounded-2xl border border-border bg-secondary p-2.5">
              <div className="grid grid-cols-4 gap-2">
                <Tile garment={top} className="col-span-2 row-span-2" />
                <Tile garment={bottom} className="row-span-2" />
                <Tile garment={socks} className="aspect-[4/5]" />
                <Tile garment={shoes} className="aspect-[4/5]" />
              </div>
              <figcaption className="px-1.5 pb-1 pt-3 text-sm font-semibold text-navy">{look.title}</figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}