import { ArrowRight, MessageCircle } from "lucide-react";
import FooterA from "@/components/concepts/a/FooterA";
import { PARENT_LINKS } from "@/lib/concepts";
import { ASSETS, waLink } from "@/lib/school";

const NUM = ["I", "II", "III"];
const btn = "inline-flex items-center justify-center gap-2 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em]";

export default function ClosingA() {
  return (
    <>
      <section className="border-y border-c-line bg-c-surface">
        <div className="mx-auto grid max-w-6xl md:grid-cols-3">
          {PARENT_LINKS.map((p, i) => (
            <a key={p.title} href={p.href} className="group border-b border-c-line px-6 py-8 last:border-b-0 md:border-b-0 md:border-r md:px-8 md:last:border-r-0">
              <span className="font-c-head text-2xl italic text-c-gold">{NUM[i]}</span>
              <span className="mt-2 flex items-center justify-between font-c-head text-2xl font-semibold text-c-navy">
                {p.title}
                <ArrowRight className="h-4 w-4 text-c-gold transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-1 block text-sm text-c-muted">{p.text}</span>
            </a>
          ))}
        </div>
      </section>
      <section className="bg-c-paper px-5 py-20 md:py-28">
        <div className="mx-auto max-w-4xl bg-c-navy p-2.5">
          <div className="border border-c-gold/50 px-6 py-14 text-center md:px-16 md:py-20">
            <img src={ASSETS.logo} alt="ILEYS Academy crest" className="mx-auto h-20 w-20 rounded-full object-cover ring-2 ring-c-gold" />
            <h2 className="mt-8 font-c-head text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.08] text-c-paper">
              Begin your child's journey at ILEYS Academy
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-c-paper/75">Admission is open throughout the year, subject to available vacancies.</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#admissions" className={`${btn} bg-c-gold text-c-navy`}>Enquire about admission</a>
              <a href={waLink()} target="_blank" rel="noreferrer" className={`${btn} border border-c-paper/40 text-c-paper`}>
                <MessageCircle className="h-4 w-4" /> WhatsApp the office
              </a>
            </div>
          </div>
        </div>
      </section>
      <FooterA />
    </>
  );
}