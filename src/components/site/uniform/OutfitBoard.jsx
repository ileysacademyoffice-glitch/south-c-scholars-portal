import GarmentCard from "@/components/site/uniform/GarmentCard";
import { GARMENTS } from "@/lib/uniform";

// A titled set of garments worn together, such as the formal or the sports uniform.
export default function OutfitBoard({ board, age }) {
  return (
    <div>
      <h4 className="font-heading text-lg font-semibold text-navy">{board.title}</h4>
      {board.note && <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted-foreground">{board.note}</p>}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {board.items.map((key) => (
          <GarmentCard key={key} garment={GARMENTS[key]} age={age} />
        ))}
      </div>
    </div>
  );
}