import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import Eyebrow from "@/components/site/Eyebrow";
import Reveal from "@/components/site/Reveal";
import { ASSETS } from "@/lib/school";

export const Route = createFileRoute("/_site/admissions")({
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

function Admissions() {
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
        <h2 className="mt-4 font-heading text-[clamp(1.9rem,4vw,3.25rem)] font-medium leading-[1.08]">Four simple steps</h2>
        <ol className="mt-12 grid gap-10 border-l border-primary/25 pl-6 md:grid-cols-4 md:gap-8 md:border-l-0 md:pl-0">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="relative md:border-t md:border-border md:pt-6">
              <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary md:hidden" />
              <Reveal delay={i * 0.08}>
                <span className="font-heading text-[2.75rem] leading-none text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-heading text-xl">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-wrap gap-3">
          <Button asChild size="lg" className="h-12 rounded-full px-7">
            <Link to="/fees">View 2026 school fees</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-primary/30 px-7 text-primary hover:bg-primary/5 hover:text-primary">
            <Link to="/enquire">Enquire about admission</Link>
          </Button>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-12 md:items-center md:gap-8">
          <div className="rounded border-t-[3px] border-accent bg-card p-7 md:col-span-7 md:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">What to bring</p>
            <h2 className="mt-3 font-heading text-2xl">Admission requirements</h2>
            <ul className="mt-6 space-y-3">
              {REQUIREMENTS.map((r) => (
                <li key={r} className="flex gap-3 text-[0.9375rem] leading-relaxed">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {r}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              Our office will let you know if anything else is needed for your child's class.
            </p>
          </div>
          <Image
            src={ASSETS.corridor}
            alt="Learners at work in an ILEYS Academy classroom"
            className="aspect-[4/5] w-full rounded object-cover md:col-span-5"
          />
        </div>
      </section>

      <CtaBand />
    </>
  );
}