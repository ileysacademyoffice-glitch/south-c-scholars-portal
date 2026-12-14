import { createFileRoute, notFound } from "@tanstack/react-router";
import ConceptBar from "@/components/concepts/ConceptBar";
import InnerPages from "@/components/concepts/InnerPages";
import HomeA from "@/components/concepts/a/HomeA";
import HomeB from "@/components/concepts/b/HomeB";
import HomeC from "@/components/concepts/c/HomeC";
import { CONCEPTS, FONTS_URL } from "@/lib/concepts";

const HOMES = { a: HomeA, b: HomeB, c: HomeC };

// Full working preview of one design concept. Not linked from the site.
export const Route = createFileRoute("/concepts/$concept")({
  validateSearch: (search) => ({ frame: search.frame ? 1 : undefined }),
  loader: ({ params }) => {
    if (!CONCEPTS[params.concept]) throw notFound();
    return null;
  },
  head: ({ params }) => ({
    meta: [
      { title: `Concept ${CONCEPTS[params.concept]?.letter ?? ""} preview | ILEYS Academy` },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "stylesheet", href: FONTS_URL }],
  }),
  component: ConceptPage,
});

function ConceptPage() {
  const { concept } = Route.useParams();
  const { frame } = Route.useSearch();
  const c = CONCEPTS[concept];
  const Home = HOMES[concept];

  return (
    <div className={`${c.cls} min-h-screen`}>
      {!frame && <ConceptBar c={c} />}
      <Home />
      <InnerPages id={c.id} />
    </div>
  );
}