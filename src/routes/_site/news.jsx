import { createFileRoute } from "@tanstack/react-router";
import Chip from "@/components/site/Chip";
import PageHero from "@/components/site/PageHero";
import Photo from "@/components/site/Photo";
import { listPublished } from "@/lib/server-fns";

export const Route = createFileRoute("/_site/news")({
  loader: () => listPublished({ data: { kinds: ["news", "achievement", "testimonial"] } }),
  head: () => ({ meta: [{ title: "News & Achievements | ILEYS Academy, South C" }, { name: "description", content: "School news, achievements and parent voices from ILEYS Academy Integrated School." }] }),
  component: News,
});

const KIND = { news: ["News", "navy"], achievement: ["Achievement", "gold"], testimonial: ["Parent voice", "red"] };
const fmt = (d) => new Date(d).toLocaleDateString("en-GB", { timeZone: "UTC", dateStyle: "medium" });
const headline = (n) => (n.kind === "testimonial" ? `“${n.title}”` : n.title);

function Meta({ item }) {
  const [label, tone] = KIND[item.kind];
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Chip tone={tone}>{label}</Chip>
      <span className="text-sm text-muted-foreground">{fmt(item.created_date)}</span>
    </div>
  );
}

function News() {
  const items = Route.useLoaderData();
  const [lead, ...rest] = items;

  return (
    <>
      <PageHero eyebrow="News" title="News, achievements & parent voices" intro="What has been happening at ILEYS Academy, told as it happens." compact />

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        {!items.length && (
          <div className="rounded-3xl bg-secondary px-6 py-14 text-center">
            <p className="font-display text-3xl italic text-navy">Stories are on their way</p>
            <p className="mt-2 text-muted-foreground">School news will be shared here soon.</p>
          </div>
        )}

        {lead && (
          <article className="grid gap-8 border-b border-border pb-14 md:grid-cols-12 md:items-center">
            {lead.image_url && <Photo src={lead.image_url} alt={lead.alt_text || lead.title} className="aspect-[3/2] rounded-3xl md:col-span-7" />}
            <div className={lead.image_url ? "md:col-span-5" : "md:col-span-12"}>
              <Meta item={lead} />
              <h2 className="mt-4 font-heading text-[clamp(1.8rem,3.5vw,2.75rem)] font-semibold leading-[1.1] text-navy">{headline(lead)}</h2>
              {lead.subtitle && <p className="mt-3 text-[0.9375rem] font-medium">{lead.subtitle}</p>}
              {lead.body && <p className="mt-4 whitespace-pre-line leading-relaxed text-muted-foreground">{lead.body}</p>}
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            {rest.map((n) => (
              <article key={n.id} className="flex flex-col">
                {n.image_url && <Photo src={n.image_url} alt={n.alt_text || n.title} className="aspect-[3/2] rounded-3xl" />}
                <div className="pt-5">
                  <Meta item={n} />
                  <h2 className="mt-3 font-heading text-[1.5rem] font-semibold leading-tight text-navy">{headline(n)}</h2>
                  {n.subtitle && <p className="mt-2 text-sm font-medium">{n.subtitle}</p>}
                  {n.body && <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{n.body}</p>}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}