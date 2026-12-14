import MobileMenu from "@/components/concepts/MobileMenu";
import { NAV_ANCHORS } from "@/lib/concepts";
import { ASSETS, SCHOOL } from "@/lib/school";

const link = "text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-c-navy transition-colors hover:text-c-red";

export default function MastheadA() {
  return (
    <header>
      <div className="bg-c-navy text-c-paper/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 text-xs md:px-8">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-c-red" />
            Admission open throughout the year
          </span>
          <span className="hidden sm:block">{SCHOOL.phones[0].display} · South C, Nairobi</span>
        </div>
      </div>
      <div className="relative border-b border-c-line bg-c-paper">
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 py-4 md:px-8">
          <nav className="hidden gap-7 lg:flex">
            {NAV_ANCHORS.slice(0, 3).map(([l, h]) => <a key={h} href={h} className={link}>{l}</a>)}
          </nav>
          <a href="#top" className="col-start-2 flex flex-col items-center text-center">
            <img src={ASSETS.logo} alt="ILEYS Academy crest" className="h-14 w-14 rounded-full object-cover ring-1 ring-c-gold md:h-16 md:w-16" />
            <span className="mt-2 font-c-head text-lg font-semibold leading-none tracking-wide text-c-navy md:text-xl">ILEYS Academy</span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.28em] text-c-muted">Integrated School</span>
          </a>
          <div className="col-start-3 flex items-center justify-end gap-7">
            <nav className="hidden gap-7 lg:flex">
              {NAV_ANCHORS.slice(3).map(([l, h]) => <a key={h} href={h} className={link}>{l}</a>)}
            </nav>
            <MobileMenu
              buttonClass="flex h-11 w-11 items-center justify-center rounded-full border border-c-line text-c-navy"
              panelClass="border-b border-c-line bg-c-paper px-5 py-3 shadow-lg"
              linkClass="border-b border-c-line py-3 font-c-head text-xl text-c-navy last:border-0"
            />
          </div>
        </div>
      </div>
    </header>
  );
}