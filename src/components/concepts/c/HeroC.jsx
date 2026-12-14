import { BookOpen, Moon, ShieldCheck } from "lucide-react";
import CImg from "@/components/concepts/CImg";
import HeaderC from "@/components/concepts/c/HeaderC";
import { AI, REAL } from "@/lib/concepts";

const tile = "flex flex-col justify-between rounded-3xl p-4 sm:p-5";
const CHIPS = [
  ["Academics", "#academics", "bg-c-navy text-c-paper"],
  ["Islamic Education", "#islamic", "bg-c-gold text-c-navy"],
  ["Student Life", "#student-life", "bg-c-red text-c-paper"],
  ["Admissions", "#admissions", "border border-c-navy text-c-navy"],
];

export default function HeroC() {
  return (
    <>
      <HeaderC />
      <section id="top" className="bg-c-paper pb-16 pt-6 md:pb-24 md:pt-10">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 rounded-full bg-c-surface px-3.5 py-1.5 text-xs font-medium text-c-ink">
              <span className="h-2 w-2 rounded-full bg-c-gold" />
              Play Group to Grade 8 · Est. 2024
            </p>
            <h1 className="mt-6 font-c-head text-[clamp(2.6rem,5.5vw,4.5rem)] font-semibold leading-[1.02] tracking-tight text-c-navy">
              Knowledge, faith and discipline for <span className="font-c-accent font-normal italic text-c-red">a brighter tomorrow.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-c-muted">
              An integrated school in South C, Nairobi, uniting the Kenyan CBC with a structured Islamic education.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#admissions" className="rounded-full bg-c-red px-6 py-3.5 font-medium text-c-paper">Enquire about admission</a>
              <a href="#academics" className="rounded-full border border-c-line px-6 py-3.5 font-medium text-c-navy">Explore the school</a>
            </div>
          </div>
          <div className="grid h-[440px] grid-cols-6 grid-rows-4 gap-3 sm:h-[540px] lg:col-span-7">
            <CImg src={AI.classroom} alt="Illustration of pupils learning together with their teacher" ai className="col-span-4 row-span-3 rounded-3xl" />
            <div className={`${tile} col-span-2 row-span-2 bg-c-navy text-c-paper`}>
              <BookOpen className="h-6 w-6 text-c-gold" />
              <div>
                <p className="font-c-head text-lg font-semibold sm:text-2xl">Knowledge</p>
                <p className="mt-1 hidden text-sm text-c-paper/70 sm:block">The Kenyan CBC, Play Group to Grade 8</p>
              </div>
            </div>
            <div className={`${tile} col-span-2 row-span-2 bg-c-gold text-c-navy`}>
              <Moon className="h-6 w-6" />
              <div>
                <p className="font-c-head text-lg font-semibold sm:text-2xl">Faith</p>
                <p className="mt-1 hidden text-sm text-c-navy/75 sm:block">Qur'an, Arabic and Islamic studies</p>
              </div>
            </div>
            <div className={`${tile} col-span-2 bg-c-red text-c-paper`}>
              <ShieldCheck className="h-5 w-5" />
              <p className="font-c-head text-lg font-semibold">Discipline</p>
            </div>
            <CImg src={REAL.gradKG} alt="ILEYS Academy kindergarten graduates celebrating, 2026" className="col-span-2 rounded-3xl" />
          </div>
        </div>
        <div className="mx-auto mt-12 flex max-w-7xl flex-wrap gap-2.5 px-5 md:px-8">
          {CHIPS.map(([label, href, cls]) => (
            <a key={href} href={href} className={`rounded-full px-4 py-2 text-sm font-medium ${cls}`}>{label}</a>
          ))}
        </div>
      </section>
    </>
  );
}