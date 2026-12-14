import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import { Image } from "@/components/ui/image";
import { listPublished } from "@/lib/server-fns";

export const Route = createFileRoute("/_site/news")({
  loader: () => listPublished({ data: { kinds: ["news", "achievement", "testimonial"] } }),
  head: () => ({ meta: [{ title: "News & Achievements | ILEYS Academy, South C" }, { name: "description", content: "School news, achievements and parent voices from ILEYS Academy Integrated School." }] }),
  component: News,
});

const LABEL = { news: "News", achievement: "Achievement", testimonial: "Parent voice" };

function News() {
  const items = Route.useLoaderData();
  return (
    <>
      <PageHero eyebrow="News" title="News, achievements & parent voices" />
      <section className="mx-auto max-w-4xl px-5 py-16">
        {!items.length && <p className="text-muted-foreground">School news will be shared here soon.</p>}
        <div className="space-y-8">
          {items.map((n) => (
            <article key={n.id} className="overflow-hidden rounded-2xl border border-border bg-card">
              {n.image_url && <Image src={n.image_url} alt={n.title} className="aspect-[16/7] w-full" />}
              <div className="p-7">
                <p className="text-xs uppercase tracking-[0.2em] text-accent">{LABEL[n.kind]} · {new Date(n.created_date).toLocaleDateString("en-GB", { timeZone: "UTC", dateStyle: "medium" })}</p>
                <h2 className="mt-2 text-2xl">{n.kind === "testimonial" ? `“${n.title}”` : n.title}</h2>
                {n.subtitle && <p className="mt-1 text-sm text-muted-foreground">{n.subtitle}</p>}
                {n.body && <p className="mt-4 whitespace-pre-line">{n.body}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}