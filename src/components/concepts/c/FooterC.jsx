import { ASSETS, SCHOOL } from "@/lib/school";

const COLS = [
  ["Visit", [SCHOOL.address, SCHOOL.landmark]],
  ["Call", SCHOOL.phones.map((p) => p.display)],
  ["Office", [SCHOOL.officeHours, SCHOOL.email]],
];

export default function FooterC() {
  return (
    <footer id="contact" className="scroll-mt-12 bg-c-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 text-sm md:grid-cols-4 md:px-8">
        <div className="flex items-start gap-3">
          <img src={ASSETS.logo} alt="ILEYS Academy crest" className="h-12 w-12 rounded-full object-cover ring-1 ring-c-line" />
          <p className="font-c-head text-lg font-semibold leading-tight text-c-navy">
            ILEYS Academy
            <span className="mt-1 block font-c-body text-sm font-normal text-c-muted">{SCHOOL.motto}</span>
          </p>
        </div>
        {COLS.map(([title, lines]) => (
          <div key={title}>
            <p className="font-semibold text-c-navy">{title}</p>
            {lines.map((l) => (
              <p key={l} className="mt-2 leading-relaxed text-c-muted">{l}</p>
            ))}
          </div>
        ))}
      </div>
      <div className="flex h-1.5">
        <span className="flex-1 bg-c-navy" />
        <span className="flex-1 bg-c-red" />
        <span className="flex-1 bg-c-gold" />
      </div>
    </footer>
  );
}