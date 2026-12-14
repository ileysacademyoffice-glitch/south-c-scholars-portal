import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import Eyebrow from "@/components/site/Eyebrow";
import { Image } from "@/components/ui/image";
import { listPublished } from "@/lib/server-fns";

export const Route = createFileRoute("/_site/news")({
  loader: () => listPublished({ data: { kinds: ["news", "achievement", "testimonial"] } }),
  head: () => ({ meta: [{ title: "News & Achievements | ILEYS Academy, South C" }, { name: "description", content: "School news, achievements and parent voices from ILEYS Academy Integrated School." }] }),
  component: News,
});

const LABEL = { news: "News", achievement: "Achievement", testimonial: "Parent voice" };
const fmt = (d) => new Date(d).toLocaleDateString("en-GB", { timeZone: "UTC", dateStyle: "medium" });
const headline = (n) => (n.kind === "testimonial" ? `“${n.title}”` : n.title);

function News() {
  const items = Route.useLoaderData();
  const [lead, ...rest] = items;

  return (
    <>
      <PageHero eyebrow="News" title="News, achievements & parent voices" intro="What has been happening at ILEYS Academy, told as it happens." compact />

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        {!items.length && <p className="text-muted-foreground">School news will be shared here soon.</p>}

        {lead && (
          <article className="grid gap-8 border-b border-border pb-14 md:grid-cols-12 md:items-center">
            {lead.image_url && (
              <Image src={lead.image_url} alt={lead.title} className="aspect-[3/2] w-full rounded object-cover md:col-span-7" />
            )}
            <div className={lead.image_url ? "md:col-span-5" : "md:col-span-12"}>
              <Eyebrow>{LABEL[lead.kind]}</Eyebrow>
              <p className="mt-3 text-sm text-muted-foreground">{fmt(lead.created_date)}</p>
              <h2 className="mt-2 font-heading text-[clamp(1.8rem,3.5vw,2.75rem)] font-medium leading-[1.1]">{headline(lead)}</h2>
              {lead.subtitle && <p className="mt-3 text-[0.9375rem] font-medium">{lead.subtitle}</p>}
              {lead.body && <p className="mt-4 whitespace-pre-line leading-relaxed text-muted-foreground">{lead.body}</p>}
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            {rest.map((n) => (
              <article key={n.id} className="flex flex-col">
                {n.image_url && <Image src={n.image_url} alt={n.title} className="aspect-[3/2] w-full rounded object-cover" />}
                <div className="pt-5">
                  <Eyebrow>{LABEL[n.kind]}</Eyebrow>
                  <p className="mt-3 text-sm text-muted-foreground">{fmt(n.created_date)}</p>
                  <h2 className="mt-2 font-heading text-[1.5rem] font-medium leading-tight">{headline(n)}</h2>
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