import OutfitBoard from "@/components/site/uniform/OutfitBoard";
import OutfitLooks from "@/components/site/uniform/OutfitLooks";

// The boys' or girls' uniform within a class slide.
export default function UniformGroup({ title, boards, looks, age }) {
  return (
    <section className="rounded-3xl border border-border bg-background p-5 md:p-7">
      <h3 className="font-heading text-2xl font-semibold text-navy md:text-3xl">{title}</h3>
      <div className="mt-6 space-y-9">
        {boards.map((board) => (
          <OutfitBoard key={board.title} board={board} age={age} />
        ))}
        {looks && <OutfitLooks looks={looks} />}
      </div>
    </section>
  );
}