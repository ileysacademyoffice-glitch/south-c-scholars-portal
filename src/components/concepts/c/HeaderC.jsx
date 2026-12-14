import MobileMenu from "@/components/concepts/MobileMenu";
import { NAV_ANCHORS } from "@/lib/concepts";
import { ASSETS } from "@/lib/school";

export default function HeaderC() {
  return (
    <header className="relative bg-c-paper">
      <div className="flex h-1.5">
        <span className="flex-1 bg-c-navy" />
        <span className="flex-1 bg-c-red" />
        <span className="flex-1 bg-c-gold" />
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-3">
          <img src={ASSETS.logo} alt="ILEYS Academy crest" className="h-12 w-12 rounded-full object-cover ring-1 ring-c-line" />
          <span className="leading-tight">
            <span className="block font-c-head text-xl font-semibold text-c-navy">ILEYS Academy</span>
            <span className="block text-xs text-c-muted">Integrated School · South C</span>
          </span>
        </a>
        <nav className="hidden items-center gap-1 rounded-full border border-c-line bg-c-surface p-1 lg:flex">
          {NAV_ANCHORS.map(([l, h]) => (
            <a key={h} href={h} className="rounded-full px-4 py-2 text-sm font-medium text-c-ink transition-colors hover:bg-c-paper">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#admissions" className="hidden items-center gap-2 rounded-full bg-c-navy px-5 py-2.5 text-sm font-medium text-c-paper sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-c-red" />
            Enquire
          </a>
          <MobileMenu
            buttonClass="flex h-11 w-11 items-center justify-center rounded-full border border-c-line text-c-navy"
            panelClass="mx-5 rounded-3xl border border-c-line bg-c-paper p-3 shadow-xl"
            linkClass="rounded-2xl px-4 py-3 font-medium text-c-ink hover:bg-c-surface"
          />
        </div>
      </div>
    </header>
  );
}