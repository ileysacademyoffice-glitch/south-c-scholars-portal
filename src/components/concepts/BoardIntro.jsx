import { CONCEPTS } from "@/lib/concepts";
import { ASSETS } from "@/lib/school";

export default function BoardIntro() {
  return (
    <header className="border-b border-c-line bg-c-surface">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <div className="flex items-center gap-4">
          <img src={ASSETS.logo} alt="ILEYS Academy crest" className="h-14 w-14 rounded-full object-cover ring-1 ring-c-line" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-c-muted">Design presentation · For approval</p>
            <p className="font-semibold text-c-ink">ILEYS Academy Integrated School</p>
          </div>
        </div>
        <h1 className="mt-10 max-w-4xl font-c-head text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.04] tracking-tight text-c-ink">
          Three visual directions for the new website
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-c-muted">
          Each concept has a working homepage on desktop and mobile, its colour palette and typography, a proposed hero image, the Academics, Islamic Education and Student Life page openings, and the Admissions and School Fees pages. The live website has not changed.
        </p>
        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {Object.values(CONCEPTS).map((c) => (
            <a key={c.id} href={`#concept-${c.id}`} className={`${c.cls} rounded-xl border border-c-line p-5 transition-shadow hover:shadow-md`}>
              <span className="flex h-2 overflow-hidden rounded-full">
                {c.palette.map((p) => (
                  <span key={p.name} className={p.cls} style={{ flexGrow: p.share }} />
                ))}
              </span>
              <span className="mt-4 block text-xs font-semibold uppercase tracking-[0.18em] text-c-muted">Concept {c.letter}</span>
              <span className={`mt-1 block text-2xl text-c-navy ${c.headClass}`}>{c.name}</span>
              <span className="mt-1 block text-sm text-c-muted">Best for {c.bestFor.toLowerCase()}</span>
            </a>
          ))}
        </div>
        <p className="mt-8 rounded-xl border border-c-line bg-c-paper p-5 text-sm leading-relaxed text-c-muted">
          <span className="font-semibold text-c-ink">About the photography. </span>
          Images marked “Illustrative image” are AI-generated to show the intended style for subjects the school has no photographs of yet: science, ICT, the library, Qur'an study, swimming, skating, football and arrival. They do not show ILEYS Academy's campus, learners or staff, and they stay labelled wherever they are used. School events, leadership and learners appear only in the school's own photographs, and the official crest is used unaltered.
        </p>
      </div>
    </header>
  );
}