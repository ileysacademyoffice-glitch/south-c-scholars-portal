import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import FeeTable from "@/components/site/FeeTable";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ASSETS } from "@/lib/school";

export const Route = createFileRoute("/_site/fees")({
  head: () => ({ meta: [{ title: "2026 School Fees | ILEYS Academy, South C Nairobi" }, { name: "description", content: "ILEYS Academy 2026 fee structure: free admission for Play Group to PP2, termly tuition from KSh 30,000, and optional school meals." }] }),
  component: Fees,
});

function Fees() {
  return (
    <>
      <PageHero eyebrow="Admissions · 2026" title="School fees" intro="Our official 2026 fee structure. Compulsory school fees and optional meal charges are shown separately." />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-20 lg:grid-cols-2">
        <FeeTable title="One-time admission fee" note="Paid once on admission" rows={[["Play Group", "FREE"], ["PP1", "FREE"], ["PP2", "FREE"], ["Grade 1 and above", "KSh 500"]]} />
        <FeeTable title="School fees per term" note="Compulsory tuition" rows={[["Play Group", "KSh 30,000"], ["PP1 – PP2", "KSh 35,000"], ["Grades 1 – 3", "KSh 40,000"], ["Grades 4 – 6", "KSh 45,000"], ["Grades 7 – 8", "KSh 55,000"]]} />
        <div className="rounded-2xl border border-dashed border-accent/60 bg-accent/5 p-6 lg:col-span-2">
          <p className="text-xs uppercase tracking-[0.2em] text-accent">Optional</p>
          <h3 className="mt-2 text-xl">School meals</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[["Daily", "KSh 100"], ["Monthly estimate", "KSh 2,000"], ["Termly estimate", "KSh 6,000"]].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-background p-4"><p className="text-sm text-muted-foreground">{k}</p><p className="font-heading text-2xl">{v}</p></div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Estimates assume about 20 school days per month and 60 per term; actual amounts depend on the school calendar.</p>
        </div>
        <Button asChild size="lg" variant="outline" className="w-fit rounded-full lg:col-span-2">
          <a href={ASSETS.brochure} target="_blank" rel="noreferrer"><Download className="mr-2 h-4 w-4" />Download the official 2026 brochure (PDF)</a>
        </Button>
        <ul className="space-y-1 text-sm text-muted-foreground lg:col-span-2">
          <li>• School transport is charged separately.</li>
          <li>• Admission is open throughout the year, subject to available vacancies.</li>
        </ul>
      </section>
      <CtaBand />
    </>
  );
}