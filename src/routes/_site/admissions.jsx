import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";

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

function Admissions() {
  return (
    <>
      <PageHero eyebrow="Admissions" title="Admission is open throughout the year" intro="Places are subject to available vacancies. Our office will guide you through each step." />
      <section className="mx-auto max-w-6xl px-5 py-20">
        <ol className="grid gap-6 md:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="rounded-2xl border border-border bg-card p-7">
              <span className="font-heading text-4xl text-accent">0{i + 1}</span>
              <h3 className="mt-4 text-xl">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button asChild size="lg" className="rounded-full"><Link to="/fees">View 2026 School Fees</Link></Button>
          <Button asChild size="lg" variant="outline" className="rounded-full"><Link to="/enquire">Enquire About Admission</Link></Button>
        </div>
        <div className="mt-12 rounded-2xl border border-border bg-secondary/50 p-7">
          <h2 className="text-2xl">Admission requirements</h2>
          <ul className="mt-4 space-y-2">
            <li>• Birth certificate or birth notification</li>
            <li>• Previous school report, where applicable</li>
            <li>• Transfer or leaving certificate, where applicable</li>
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}