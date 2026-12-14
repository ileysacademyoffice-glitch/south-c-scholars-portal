import { ASSETS, SCHOOL } from "@/lib/school";

const COLS = [
  ["Visit", [SCHOOL.address, SCHOOL.landmark]],
  ["Call", SCHOOL.phones.map((p) => p.display)],
  ["Office", [SCHOOL.officeHours, SCHOOL.email]],
];

export default function FooterA() {
  return (
    <footer id="contact" className="scroll-mt-12 bg-c-navy text-c-paper/75">
      <div className="mx-auto max-w-6xl px-5 py-16 text-center md:px-8">
        <img src={ASSETS.logo} alt="ILEYS Academy crest" className="mx-auto h-16 w-16 rounded-full object-cover ring-1 ring-c-gold" />
        <p className="mt-4 font-c-head text-2xl font-semibold text-c-paper">ILEYS Academy Integrated School</p>
        <p className="mt-1 font-c-head text-lg italic text-c-gold">{SCHOOL.motto}</p>
        <div className="mx-auto mt-10 grid max-w-4xl gap-8 border-t border-c-gold/20 pt-10 text-sm sm:grid-cols-3">
          {COLS.map(([title, lines]) => (
            <div key={title}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-c-gold">{title}</p>
              {lines.map((l) => (
                <p key={l} className="mt-2 leading-relaxed">{l}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}