import MobileMenu from "@/components/concepts/MobileMenu";
import { NAV_ANCHORS } from "@/lib/concepts";
import { ASSETS } from "@/lib/school";

export default function HeaderB() {
  return (
    <header className="relative border-b border-c-line bg-c-paper">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <a href="#top" className="flex items-center gap-3">
          <img src={ASSETS.logo} alt="ILEYS Academy crest" className="h-12 w-12 rounded-full object-cover ring-2 ring-c-line" />
          <span className="leading-none">
            <span className="block font-c-head text-[1.35rem] font-extrabold uppercase tracking-tight text-c-navy c-condensed">ILEYS Academy</span>
            <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.22em] text-c-red">Integrated School</span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_ANCHORS.map(([l, h]) => (
            <a key={h} href={h} className="text-xs font-bold uppercase tracking-[0.12em] text-c-navy transition-colors hover:text-c-red">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#admissions" className="hidden bg-c-red px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-c-paper sm:inline-block">
            Enquire now
          </a>
          <MobileMenu
            buttonClass="flex h-11 w-11 items-center justify-center bg-c-navy text-c-paper"
            panelClass="bg-c-navy px-5 py-2 shadow-xl"
            linkClass="border-b border-c-paper/10 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-c-paper last:border-0"
          />
        </div>
      </div>
    </header>
  );
}