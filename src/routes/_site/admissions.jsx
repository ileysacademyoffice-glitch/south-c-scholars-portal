import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import Eyebrow from "@/components/site/Eyebrow";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import { ILLUSTRATIVE, realOrAny } from "@/lib/imagery";
import { listPublished } from "@/lib/server-fns";
import { ASSETS, TERMS, waLink } from "@/lib/school";

export const Route = createFileRoute("/_site/admissions")({
  loader: () => listPublished({ data: { kinds: ["photo"] } }),
  head: () => ({ meta: [{ title: "Admissions | ILEYS Academy Integrated School, South C Nairobi" }, { name: "description", content: "Admission at ILEYS Academy is open throughout the year, subject to vacancies. Learn how to enquire, visit and enrol your child." }] }),
  component: Admissions,
});

const STEPS = [
  ["Enquire", "Send us an enquiry online, call, or message us on WhatsApp."],
  ["Visit the school", "Book a visit to see our classrooms and meet our team."],
  ["Discuss placement", "We confirm the right class for your child and available vacancies."],
  ["Enrol", "Our office guides you through registration and the admission fee."],
];
const REQUIREMENTS = ["Birth certificate or birth notification", "Previous school report, where applicable", "Transfer or leaving certificate, where applicable"];
const NUM = ["bg-navy text-navy-foreground", "bg-accent text-accent-foreground", "bg-primary text-primary-foreground", "bg-navy text-navy-foreground"];

function Admissions() {
  const photos = Route.useLoaderData();
  const side = realOrAny(photos, ["admissions-side"], { src: ILLUSTRATIVE.classroom, alt: "Illustration of pupils learning together with their teacher" }, [ASSETS.campus]);
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="Admission is open throughout the year"
        intro="Places are subject to available vacancies. Our office will guide you through each step, from your first enquiry to your child's first day."
        image={ASSETS.campus}
        imageAlt="ILEYS Academy campus in Akiba 2 Estate, South C"
      />

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <Eyebrow>How it works</Eyebrow>
        <h2 className="mt-2 font-heading text-[clamp(1.9rem,4vw,3.25rem)] font-semibold leading-[1.08] text-navy">Four simple steps</h2>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="h-full rounded-3xl bg-secondary p-6">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl font-heading text-lg font-semibold ${NUM[i]}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 font-heading text-xl font-semibold text-navy">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild size="lg" className="h-12 rounded-full px-7">
            <Link to="/fees">View 2026 school fees</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-7 text-navy hover:bg-secondary hover:text-navy">
            <Link to="/enquire">Enquire about admission</Link>
          </Button>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-12 md:items-center">
          <div className="rounded-3xl border border-border bg-card p-7 md:col-span-7 md:p-10">
            <Eyebrow>What to bring</Eyebrow>
            <h2 className="mt-1 font-heading text-2xl font-semibold text-navy">Admission requirements</h2>
            <ul className="mt-6 space-y-3">
              {REQUIREMENTS.map((r) => (
                <li key={r} className="flex gap-3 text-[0.9375rem] leading-relaxed">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-3.5 w-3.5 text-primary" />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">Our office will let you know if anything else is needed for your child's class.</p>
          </div>
          <Photo
            src={side.src}
            alt={side.alt}
            illustrative={side.illustrative}
            className="aspect-[4/3] rounded-[2rem] md:col-span-5"
          />
        </div>
      </section>

      <section id="term-dates" className="scroll-mt-24 bg-secondary">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <Eyebrow>Term dates</Eyebrow>
          <h2 className="mt-2 font-heading text-[clamp(1.8rem,3.5vw,2.75rem)] font-semibold leading-[1.1] text-navy">When the school year runs</h2>
          {TERMS.length ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {TERMS.map((t) => (
                <div key={t.term} className="rounded-3xl bg-background p-6">
                  <p className="font-heading text-xl font-semibold text-navy">{t.term}</p>
                  <p className="mt-3 text-sm text-muted-foreground">Opens <span className="font-medium text-foreground">{t.opens}</span></p>
                  <p className="mt-1 text-sm text-muted-foreground">Closes <span className="font-medium text-foreground">{t.closes}</span></p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 flex flex-col gap-4 rounded-3xl bg-background p-6 md:flex-row md:items-center md:justify-between md:p-8">
              <p className="max-w-xl text-muted-foreground">The school calendar is confirmed by the office each term. Ask us for the current opening and closing dates.</p>
              <Button asChild variant="outline" className="h-11 w-fit rounded-full px-6 text-navy hover:bg-secondary hover:text-navy">
                <a href={waLink("Assalamu alaikum, please share the opening and closing dates for this term at ILEYS Academy.")} target="_blank" rel="noreferrer">Ask for term dates</a>
              </Button>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}