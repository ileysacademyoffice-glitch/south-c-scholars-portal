import { ArrowUpRight, Banknote, CalendarDays, FileText } from "lucide-react";
import CImg from "@/components/concepts/CImg";
import FooterC from "@/components/concepts/c/FooterC";
import { AI, PARENT_LINKS } from "@/lib/concepts";
import { waLink } from "@/lib/school";

const ICONS = [[Banknote, "bg-c-navy text-c-paper"], [CalendarDays, "bg-c-gold text-c-navy"], [FileText, "bg-c-red text-c-paper"]];

export default function ClosingC() {
  return (
    <>
      <section className="bg-c-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="font-c-accent text-2xl italic text-c-red">For parents</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {PARENT_LINKS.map((p, i) => {
              const [Icon, cls] = ICONS[i];
              return (
                <a key={p.title} href={p.href} className="group flex items-start gap-4 rounded-3xl bg-c-paper p-6">
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${cls}`}><Icon className="h-5 w-5" /></span>
                  <span className="flex-1">
                    <span className="block font-c-head text-xl font-semibold text-c-navy">{p.title}</span>
                    <span className="mt-1 block text-sm text-c-muted">{p.text}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-c-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              );
            })}
          </div>
          <div className="mt-6 grid overflow-hidden rounded-[2rem] bg-c-navy md:grid-cols-2">
            <div className="p-8 text-c-paper md:p-14">
              <div className="flex gap-1.5">
                <span className="h-1.5 w-8 rounded-full bg-c-red" />
                <span className="h-1.5 w-8 rounded-full bg-c-gold" />
              </div>
              <h2 className="mt-6 font-c-head text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-tight">
                Your child's first day starts with a <span className="font-c-accent font-normal italic text-c-gold">conversation.</span>
              </h2>
              <p className="mt-4 max-w-md text-c-paper/75">Admission is open throughout the year, subject to available vacancies.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#admissions" className="rounded-full bg-c-red px-6 py-3.5 font-medium text-c-paper">Enquire about admission</a>
                <a href={waLink()} target="_blank" rel="noreferrer" className="rounded-full border border-c-paper/30 px-6 py-3.5 font-medium text-c-paper">WhatsApp the office</a>
              </div>
            </div>
            <div className="relative min-h-[280px]">
              <CImg src={AI.arrival} alt="Illustration of a mother and son walking to a school gate" ai fill />
            </div>
          </div>
        </div>
      </section>
      <FooterC />
    </>
  );
}