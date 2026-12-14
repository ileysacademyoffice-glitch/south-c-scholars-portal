import { createFileRoute } from "@tanstack/react-router";
import BoardIntro from "@/components/concepts/BoardIntro";
import ConceptSummary from "@/components/concepts/ConceptSummary";
import PhotoReview from "@/components/concepts/PhotoReview";
import Recommendation from "@/components/concepts/Recommendation";
import { CONCEPTS, FONTS_URL } from "@/lib/concepts";

// Temporary design presentation for the owner's approval. Not linked from the site.
export const Route = createFileRoute("/concepts/")({
  head: () => ({
    meta: [{ title: "Design concepts | ILEYS Academy" }, { name: "robots", content: "noindex, nofollow" }],
    links: [{ rel: "stylesheet", href: FONTS_URL }],
  }),
  component: ConceptsBoard,
});

function ConceptsBoard() {
  return (
    <main className="concept-board min-h-screen">
      <BoardIntro />
      {Object.values(CONCEPTS).map((c) => (
        <ConceptSummary key={c.id} c={c} />
      ))}
      <PhotoReview />
      <Recommendation />
    </main>
  );
}