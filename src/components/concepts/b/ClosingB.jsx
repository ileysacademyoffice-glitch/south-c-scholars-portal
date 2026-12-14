import { ArrowUpRight, MessageCircle } from "lucide-react";
import FooterB from "@/components/concepts/b/FooterB";
import { PARENT_LINKS } from "@/lib/concepts";
import { waLink } from "@/lib/school";

const btn = "inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold uppercase tracking-[0.12em]";

export default function ClosingB() {
  return (
    <>
      <section className="bg-c-paper py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-c-red">For parents</p>
          <div className="mt-6 border-t-4 border-c-navy">
            {PARENT_LINKS.map((p) => (
              <a key={p.title} href={p.href} className="group flex items-center justify-between gap-6 border-b border-c-line py-6">
                <span>
                  <span className="block font-c-head text-3xl font-extrabold uppercase leading-none text-c-navy c-condensed md:text-4xl">{p.title}</span>
                  <span className="mt-2 block text-sm text-c-muted">{p.text}</span>
                </span>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-c-red text-c-paper transition-transform group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-c-red text-c-paper">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 md:flex-row md:items-end md:justify-between md:px-8 md:py-20">
          <h2 className="font-c-head text-[clamp(2.6rem,6vw,5.25rem)] font-extrabold uppercase leading-[0.88] c-condensed">
            Admission is<br />open all year.
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#admissions" className={`${btn} bg-c-paper text-c-red`}>Enquire now</a>
            <a href={waLink()} target="_blank" rel="noreferrer" className={`${btn} bg-c-navy text-c-paper`}>
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
      <FooterB />
    </>
  );
}