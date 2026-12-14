import { ASSETS, SCHOOL } from "@/lib/school";

const COLS = [
  ["Visit", [SCHOOL.address, SCHOOL.landmark]],
  ["Call", SCHOOL.phones.map((p) => p.display)],
  ["Office", [SCHOOL.officeHours, SCHOOL.email]],
];

export default function FooterB() {
  return (
    <footer id="contact" className="scroll-mt-12 bg-c-navy text-c-paper/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 text-sm md:grid-cols-4 md:px-8">
        <div className="flex items-start gap-3">
          <img src={ASSETS.logo} alt="ILEYS Academy crest" className="h-12 w-12 rounded-full object-cover" />
          <p className="font-c-head text-lg font-extrabold uppercase leading-tight text-c-paper c-condensed">
            ILEYS Academy
            <span className="block text-c-paper/60">Integrated School</span>
          </p>
        </div>
        {COLS.map(([title, lines]) => (
          <div key={title}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-c-paper">{title}</p>
            {lines.map((l) => (
              <p key={l} className="mt-2 leading-relaxed">{l}</p>
            ))}
          </div>
        ))}
      </div>
      <div className="h-2 bg-c-red" />
    </footer>
  );
}